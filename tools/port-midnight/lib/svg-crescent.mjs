// svg-crescent.mjs: reads an SVG icon that is a crescent (one circle with another cut out of it) as those two circles.
//
// Phoenix's element rules draw boxes, not images or font glyphs it can be made to use, but a box with a big enough
// `border-radius` is a circle, and a crescent is two of them: one in the icon's color and one over it in the background's.
// The outline's own arcs say where the circles are, so the shape is read off the path rather than drawn by eye, and the
// result is checked against the path by area before it is trusted.
//
//   const moon = crescent(svgText); // { box: [w, h], outer: [cx, cy, r], cut: [cx, cy, r], overlap }  (or null)

/** The numbers and commands of a path's `d`. */
function tokens(d) {
  return [...d.matchAll(/([a-zA-Z])|(-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/g)].map((m) => (m[1] ? m[1] : Number(m[2])));
}

/** An SVG arc by its end points, as a center, a start angle and a sweep (SVG 1.1, F.6.5). */
function arcCenter(x1, y1, rx, ry, phi, large, sweep, x2, y2) {
  const cos = Math.cos(phi), sin = Math.sin(phi);
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2;
  const x1p = cos * dx + sin * dy, y1p = -sin * dx + cos * dy;
  const grow = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (grow > 1) { rx *= Math.sqrt(grow); ry *= Math.sqrt(grow); }
  const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
  const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
  const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, num / den));
  const cxp = (k * rx * y1p) / ry, cyp = (-k * ry * x1p) / rx;
  const cx = cos * cxp - sin * cyp + (x1 + x2) / 2, cy = sin * cxp + cos * cyp + (y1 + y2) / 2;
  const angle = (ux, uy, vx, vy) => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
  const start = angle(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
  let sweepBy = angle((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
  if (!sweep && sweepBy > 0) sweepBy -= 2 * Math.PI;
  if (sweep && sweepBy < 0) sweepBy += 2 * Math.PI;
  return { cx, cy, rx, ry, phi, start, sweepBy };
}

/** The path as runs of points, one per segment: lines, Béziers and arcs, sampled. */
function segments(d) {
  const t = tokens(d), out = [];
  let i = 0, cmd = "", x = 0, y = 0, sx = 0, sy = 0, px = 0, py = 0;
  const num = () => t[i++];
  const bez = (p) => { const run = []; for (let s = 0; s <= 40; s++) { const u = s / 40, v = 1 - u; run.push([v ** 3 * p[0][0] + 3 * v * v * u * p[1][0] + 3 * v * u * u * p[2][0] + u ** 3 * p[3][0], v ** 3 * p[0][1] + 3 * v * v * u * p[1][1] + 3 * v * u * u * p[2][1] + u ** 3 * p[3][1]]); } return run; };
  while (i < t.length) {
    if (typeof t[i] === "string") cmd = t[i++];
    const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
    const ox = rel ? x : 0, oy = rel ? y : 0;
    if (C === "M") { x = ox + num(); y = oy + num(); sx = x; sy = y; cmd = rel ? "l" : "L"; continue; }
    if (C === "Z") { if (x !== sx || y !== sy) out.push({ kind: "L", pts: [[x, y], [sx, sy]] }); x = sx; y = sy; continue; }
    if (C === "L") { const nx = ox + num(), ny = oy + num(); out.push({ kind: "L", pts: [[x, y], [nx, ny]] }); x = nx; y = ny; continue; }
    if (C === "H") { const nx = ox + num(); out.push({ kind: "L", pts: [[x, y], [nx, y]] }); x = nx; continue; }
    if (C === "V") { const ny = (rel ? y : 0) + num(); out.push({ kind: "L", pts: [[x, y], [x, ny]] }); y = ny; continue; }
    if (C === "C") {
      const p = [[x, y], [ox + num(), oy + num()], [ox + num(), oy + num()], [ox + num(), oy + num()]];
      out.push({ kind: "C", pts: bez(p) }); px = p[2][0]; py = p[2][1]; x = p[3][0]; y = p[3][1]; continue;
    }
    if (C === "S") {
      const c1 = [2 * x - px, 2 * y - py];
      const p = [[x, y], c1, [ox + num(), oy + num()], [ox + num(), oy + num()]];
      out.push({ kind: "C", pts: bez(p) }); px = p[2][0]; py = p[2][1]; x = p[3][0]; y = p[3][1]; continue;
    }
    if (C === "A") {
      const rx = num(), ry = num(), phi = (num() * Math.PI) / 180, large = num(), sweep = num();
      const nx = ox + num(), ny = oy + num();
      const a = arcCenter(x, y, rx, ry, phi, large, sweep, nx, ny), run = [];
      for (let s = 0; s <= 40; s++) { const u = a.start + (a.sweepBy * s) / 40; run.push([a.cx + a.rx * Math.cos(u) * Math.cos(phi) - a.ry * Math.sin(u) * Math.sin(phi), a.cy + a.rx * Math.cos(u) * Math.sin(phi) + a.ry * Math.sin(u) * Math.cos(phi)]); }
      out.push({ kind: "A", pts: run, circle: Math.abs(a.rx - a.ry) < 1e-6 ? [a.cx, a.cy, a.rx] : null }); x = nx; y = ny; continue;
    }
    throw new Error(`path command ${cmd} is not read`);
  }
  return out;
}

/** The circle through points, by least squares: x² + y² + Dx + Ey + F = 0. */
function fitCircle(pts) {
  let sxx = 0, sxy = 0, syy = 0, sx = 0, sy = 0, n = pts.length, bx = 0, by = 0, b1 = 0;
  for (const [x, y] of pts) { const z = x * x + y * y; sxx += x * x; sxy += x * y; syy += y * y; sx += x; sy += y; bx += x * z; by += y * z; b1 += z; }
  const M = [[sxx, sxy, sx, bx], [sxy, syy, sy, by], [sx, sy, n, b1]];
  for (let c = 0; c < 3; c++) { // Gauss–Jordan
    let p = c; for (let r = c + 1; r < 3; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    if (Math.abs(M[c][c]) < 1e-9) return null;
    for (let r = 0; r < 3; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k < 4; k++) M[r][k] -= f * M[c][k]; }
  }
  const [a, b, c] = M.map((row, r) => row[3] / row[r]);
  const cx = a / 2, cy = b / 2, r2 = c + cx * cx + cy * cy;
  return r2 > 0 ? [cx, cy, Math.sqrt(r2)] : null;
}

const inside = (poly, x, y) => { // even-odd
  let on = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) on = !on;
  }
  return on;
};

export function crescent(svg) {
  const view = /viewBox\s*=\s*["']\s*([-\d.eE]+)[ ,]+([-\d.eE]+)[ ,]+([-\d.eE]+)[ ,]+([-\d.eE]+)/.exec(svg);
  const d = [...svg.matchAll(/<path[^>]*\sd\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]).join(" ");
  if (!view || !d) return null;
  const [vx, vy, vw, vh] = view.slice(1).map(Number);
  let segs; try { segs = segments(d); } catch { return null; }
  // Each curved segment says which circle it is on: an arc by its radius, a Bézier by the circle through its points.
  // Short ones (the rounded tips of the horns) are skipped: only the long arcs place the circles.
  const long = segs.filter((s) => s.kind !== "L").map((s) => {
    const length = s.pts.slice(1).reduce((sum, p, k) => sum + Math.hypot(p[0] - s.pts[k][0], p[1] - s.pts[k][1]), 0);
    return { length, circle: s.circle ?? fitCircle(s.pts), pts: s.pts };
  }).filter((s) => s.circle && s.length > 0.2 * Math.max(vw, vh));
  const groups = [];
  for (const s of long) {
    const [cx, cy, r] = s.circle;
    const g = groups.find((g) => Math.hypot(g.c[0] - cx, g.c[1] - cy) < 0.03 * Math.max(vw, vh) && Math.abs(g.c[2] - r) < 0.03 * Math.max(vw, vh));
    if (g) { g.pts.push(...s.pts); g.length += s.length; } else groups.push({ c: s.circle, pts: [...s.pts], length: s.length });
  }
  if (groups.length !== 2) return null;
  const [outer, cut] = groups.map((g) => fitCircle(g.pts)).sort((a, b) => b[2] - a[2]);
  // The outline against the two circles, by area on a grid.
  const poly = segs.flatMap((s) => s.pts);
  const N = 160; let both = 0, either = 0;
  for (let gy = 0; gy < N; gy++) for (let gx = 0; gx < N; gx++) {
    const x = vx + ((gx + 0.5) / N) * vw, y = vy + ((gy + 0.5) / N) * vh;
    const real = inside(poly, x, y);
    const mine = Math.hypot(x - outer[0], y - outer[1]) < outer[2] && Math.hypot(x - cut[0], y - cut[1]) >= cut[2];
    if (real && mine) both++;
    if (real || mine) either++;
  }
  return { box: [vw, vh], origin: [vx, vy], outer, cut, overlap: either ? both / either : 0 };
}
