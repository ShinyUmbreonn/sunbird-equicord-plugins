// @description Gives every user their own color, like an IRC client, by tinting their messages or adding a colored dot after their name (port of Equicord's IrcColors)
// @version 1.1.0
// @author sunbird-equicord-ports

const redraw = () => { tint.update?.(); dot?.update?.(); };
const S = phoenix.settings.define({
  style: { type: "select", title: "Where to show the color", options: [{ value: "tint", label: "Name and text" }, { value: "text", label: "Text only" }, { value: "dot", label: "A dot after the name" }], default: "tint", onChange: redraw },
  lightness: { type: "slider", min: 0, max: 100, step: 1, title: "Lightness (%)", description: "Lower it if the colors are too light.", default: 70, onChange: redraw },
  saturation: { type: "slider", min: 0, max: 100, step: 1, title: "Saturation (%)", default: 100, onChange: redraw },
  seed: { type: "text", title: "Seed", description: "Changing this reshuffles everyone's color.", default: "", onChange: redraw },
  onlyDms: { type: "switch", title: "Only in DMs", default: false, onChange: redraw },
});

// FNV-1a over id + seed, the hue is its remainder modulo 360
function hue(id) {
  let h = 0x811c9dc5;
  for (const c of String(id) + (S.seed ?? "")) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h % 360;
}
function argb(h, s, l) {
  s = Math.min(Math.max(s, 0), 100) / 100; l = Math.min(Math.max(l, 0), 100) / 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); };
  return ((0xff << 24) | (f(0) << 16) | (f(8) << 8) | f(4)) >>> 0;
}
const colorOf = (id) => argb(hue(id), Number(S.saturation), Number(S.lightness));

const tint = phoenix.ui.addMessageAccessory({
  placement: "content",
  render(ctx) {
    const m = ctx.message;
    if (S.style === "dot" || !m?.author?.id) return null;
    if (S.onlyDms && phoenix.here?.()?.guildId) return null;
    return S.style === "text" ? { text: "", textColor: colorOf(m.author.id) } : { text: "", tint: colorOf(m.author.id) };
  },
});
const dot = phoenix.ui.addMessageHeaderDecoration?.({
  render: ({ userId }) => (S.style === "dot" ? { text: "●", color: colorOf(userId) } : null),
});
