// @description Colors Discord's whole interface from one accent color you pick, light or dark (port of Equicord's ClientTheme)
// @version 1.1.0
// @author sunbird-equicord-ports

const S = phoenix.settings.define({
  enabled: { type: "switch", title: "Apply the color", description: "Off until you turn it on: a color from here replaces whatever theme is saved in the Themes tab.", default: false, onChange: () => apply() },
  color: { type: "color", title: "Accent color", default: "#5865f2", onChange: () => apply() },
  light: { type: "switch", title: "Light theme", default: false, onChange: () => apply() },
  tint: { type: "slider", min: 0, max: 100, step: 1, title: "How much the color tints the backgrounds (%)", default: 35, onChange: () => apply() },
});

function parse(hex) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex).trim());
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const n = parseInt(h, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((x) => x / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  let hue = 0;
  if (d) hue = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: Math.round((hue * 60 + 360) % 360), s: d ? d / (1 - Math.abs(2 * l - 1)) : 0, l, hex: "#" + h.toLowerCase() };
}

function css(c, light, tint) {
  const sat = Math.round(c.s * 100 * (Math.min(Math.max(tint, 0), 100) / 100));
  const hsl = (s, l) => `hsl(${c.h}, ${s}%, ${l}%)`;
  const bg = light ? [96, 93, 90, 98] : [13, 10, 8, 16];
  return `:root {
  --bg-primary: ${hsl(sat, bg[0])};
  --bg-secondary: ${hsl(sat, bg[1])};
  --bg-tertiary: ${hsl(sat, bg[2])};
  --bg-elevated: ${hsl(sat, bg[3])};
  --accent-color: ${c.hex};
  --text-normal: ${light ? hsl(sat, 12) : hsl(Math.min(sat, 20), 94)};
  --text-muted: ${light ? hsl(Math.min(sat, 20), 38) : hsl(Math.min(sat, 20), 66)};
  --ui-border-color: ${hsl(sat, light ? 80 : 22)};
}`;
}

let applied = false;
// Clearing is for a color this plugin put on: clearing with none there would drop the theme the user saved.
function clear() {
  if (applied) phoenix.themes?.clear?.();
  applied = false;
}
function apply() {
  if (!phoenix.themes?.supported?.()) return phoenix.log.warn("ClientTheme: this Discord build can't be themed");
  if (!S.enabled) return clear();
  const c = parse(S.color);
  if (!c) return phoenix.log.warn(`ClientTheme: "${S.color}" is not a hex color`);
  applied = !!phoenix.themes.setCss(css(c, !!S.light, Number(S.tint) || 0)) || applied;
}
apply();
phoenix.onUnload(clear);

phoenix.commands.register({
  name: "clienttheme",
  description: "Color the interface from a hex color, or off",
  options: [{ name: "color", description: "A hex color such as #3ba55d, or off", type: "text" }],
  execute(args, ctx) {
    const q = String(args ?? "").trim();
    if (!q) return void ctx.reply(`Accent ${S.color}, ${S.light ? "light" : "dark"}. /clienttheme #hex changes it.`);
    if (q.toLowerCase() === "off") { S.enabled = false; clear(); return void ctx.reply("Back to Discord's colors."); }
    const c = parse(q);
    if (!c) return void ctx.reply(`"${q}" is not a hex color.`);
    if (phoenix.themes?.supported?.()) { S.color = c.hex; S.enabled = true; }
    const set = phoenix.themes?.setCss?.(css(c, !!S.light, Number(S.tint) || 0));
    applied = !!set || applied;
    ctx.reply(set ? `Accent ${c.hex}.` : "This Discord build can't be themed.");
  },
});
