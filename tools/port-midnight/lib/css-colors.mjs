// A small CSS color evaluator: just enough of CSS Color 4 to resolve a theme's custom properties down to
// colors Discord Phoenix's theme parser reads (#hex, rgb(), rgba()).
//
// Handles var() with fallbacks, #hex, rgb()/rgba(), hsl()/hsla(), oklch(), named colors, color-mix() in srgb/hsl,
// and takes the first color of a linear-gradient(). Anything else returns null.

const NAMED = {
  transparent: [0, 0, 0, 0], black: [0, 0, 0, 1], white: [255, 255, 255, 1], red: [255, 0, 0, 1], lime: [0, 255, 0, 1],
  blue: [0, 0, 255, 1], yellow: [255, 255, 0, 1], magenta: [255, 0, 255, 1], cyan: [0, 255, 255, 1], gray: [128, 128, 128, 1],
  grey: [128, 128, 128, 1], orange: [255, 165, 0, 1], pink: [255, 192, 203, 1], purple: [128, 0, 128, 1],
};

/** Splits on `sep` at the top level only, so commas inside nested parentheses stay put. */
export function splitTop(text, sep = ",") {
  const out = [];
  let depth = 0, cur = "";
  for (const ch of text) {
    if (ch === "(") depth++;
    else if (ch === ")") depth--;
    if (ch === sep && depth === 0) { out.push(cur.trim()); cur = ""; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const num = (s) => (s.endsWith("%") ? parseFloat(s) / 100 : parseFloat(s));

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0) * 255, f(8) * 255, f(4) * 255];
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (d === 0) return [NaN, 0, l]; // NaN hue: powerless, takes the other color's hue when mixed
  const s = d / (1 - Math.abs(2 * l - 1));
  let h;
  if (max === r) h = ((g - b) / d) % 6; else if (max === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
}

function oklchToRgb(L, C, H) {
  const h = (H * Math.PI) / 180, a = C * Math.cos(h), b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b, m_ = L - 0.1055613458 * a - 0.0638541728 * b, s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
  const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  return lin.map((c) => 255 * clamp(c <= 0.0031308 ? 12.92 * c : 1.055 * Math.abs(c) ** (1 / 2.4) * Math.sign(c) - 0.055, 0, 1));
}

function args(inner) {
  // "220 20% 60% / 0.5" or "220, 20%, 60%, 0.5"
  const slash = splitTop(inner, "/");
  const head = slash[0].includes(",") ? splitTop(slash[0], ",") : slash[0].trim().split(/\s+/);
  const alpha = slash[1] ? num(slash[1].trim()) : head.length > 3 ? num(head[3]) : 1;
  return { parts: head.slice(0, 3), alpha };
}

function mix(space, a, b, pa, pb) {
  // percentages: both given, one given, or neither (CSS Color 5)
  let p1 = pa, p2 = pb;
  if (p1 == null && p2 == null) { p1 = 0.5; p2 = 0.5; } else if (p1 == null) p1 = 1 - p2; else if (p2 == null) p2 = 1 - p1;
  const sum = p1 + p2, scale = sum > 1 ? 1 / sum : 1, alphaScale = sum < 1 ? sum : 1;
  p1 = (p1 / (sum || 1)); p2 = (p2 / (sum || 1));
  const alpha = (a[3] * p1 + b[3] * p2) * (alphaScale === 1 ? 1 : alphaScale);
  void scale;
  if (alpha === 0) return [0, 0, 0, 0];
  if (space === "hsl") {
    const A = rgbToHsl(a[0], a[1], a[2]), B = rgbToHsl(b[0], b[1], b[2]);
    let ha = A[0], hb = B[0];
    if (Number.isNaN(ha)) ha = hb; if (Number.isNaN(hb)) hb = ha;
    if (Number.isNaN(ha)) ha = hb = 0;
    let d = hb - ha; if (d > 180) d -= 360; if (d < -180) d += 360;
    const h = ha + d * p2;
    const wa = a[3] * p1, wb = b[3] * p2, w = wa + wb; // premultiplied weights
    const s = (A[1] * wa + B[1] * wb) / w, l = (A[2] * wa + B[2] * wb) / w;
    return [...hslToRgb(h, s, l), alpha];
  }
  const wa = a[3] * p1, wb = b[3] * p2, w = wa + wb;
  return [0, 1, 2].map((i) => (a[i] * wa + b[i] * wb) / w).concat(alpha);
}

/**
 * Evaluates `value` to [r, g, b, a] (0-255, a 0-1), looking up var(--x) in `env` (a Map or object of raw values),
 * or returns null when it is not a color this knows.
 */
export function evaluate(value, env, depth = 0) {
  if (depth > 24 || value == null) return null;
  let v = String(value).replace(/\/\*.*?\*\//gs, "").replace(/!important/i, "").trim();
  const lower = v.toLowerCase();
  const get = (k) => (env instanceof Map ? env.get(k) : env[k]);

  if (NAMED[lower]) return [...NAMED[lower]];
  let m = /^#([0-9a-f]{3,8})$/i.exec(v);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join("");
    if (h.length !== 6 && h.length !== 8) return null;
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1];
  }
  m = /^([a-z-]+)\((.*)\)$/is.exec(v);
  if (!m) return null;
  const fn = m[1].toLowerCase(), inner = m[2];
  if (fn === "var") {
    const [name, ...fallback] = splitTop(inner, ",");
    const got = get(name.trim());
    if (got != null) { const r = evaluate(got, env, depth + 1); if (r) return r; }
    return fallback.length ? evaluate(fallback.join(","), env, depth + 1) : null;
  }
  if (fn === "rgb" || fn === "rgba") {
    const { parts, alpha } = args(inner);
    const c = parts.map((p) => (p.endsWith("%") ? (parseFloat(p) / 100) * 255 : parseFloat(p)));
    return c.some(Number.isNaN) ? null : [...c.map((x) => clamp(x, 0, 255)), clamp(alpha, 0, 1)];
  }
  if (fn === "hsl" || fn === "hsla") {
    const { parts, alpha } = args(inner);
    const rgb = hslToRgb(parseFloat(parts[0]), num(parts[1]), num(parts[2]));
    return rgb.some(Number.isNaN) ? null : [...rgb, clamp(alpha, 0, 1)];
  }
  if (fn === "oklch") {
    const { parts, alpha } = args(inner);
    const L = parts[0].endsWith("%") ? parseFloat(parts[0]) / 100 : parseFloat(parts[0]);
    return [...oklchToRgb(L, parseFloat(parts[1]), parseFloat(parts[2])), clamp(alpha, 0, 1)];
  }
  if (fn === "color-mix") {
    const [first, ...rest] = splitTop(inner, ",");
    const space = /\bin\s+(srgb|hsl)\b/i.exec(first)?.[1]?.toLowerCase();
    if (!space || rest.length !== 2) return null;
    const side = (s) => {
      const pm = /\s(\d+(?:\.\d+)?)%\s*$/.exec(s), pm2 = /^(\d+(?:\.\d+)?)%\s+/.exec(s);
      const pct = pm ? parseFloat(pm[1]) / 100 : pm2 ? parseFloat(pm2[1]) / 100 : null;
      const color = evaluate(s.replace(/\s(\d+(?:\.\d+)?)%\s*$/, "").replace(/^(\d+(?:\.\d+)?)%\s+/, ""), env, depth + 1);
      return [color, pct];
    };
    const [[a, pa], [b, pb]] = [side(rest[0]), side(rest[1])];
    return a && b ? mix(space, a, b, pa, pb) : null;
  }
  if (fn === "linear-gradient") {
    for (const part of splitTop(inner, ",")) {
      const c = evaluate(part.replace(/\s+\d+(\.\d+)?%\s*$/, ""), env, depth + 1);
      if (c) return c;
    }
  }
  return null;
}

/** [r,g,b,a] to the shortest form Phoenix reads: #rrggbb when opaque, rgba() otherwise. */
export function format([r, g, b, a]) {
  const h = (x) => Math.round(clamp(x, 0, 255)).toString(16).padStart(2, "0");
  if (a >= 0.9995) return `#${h(r)}${h(g)}${h(b)}`;
  return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${+a.toFixed(3)})`;
}
