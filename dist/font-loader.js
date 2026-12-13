// @description Replaces Discord's fonts with any family installed on your system; /fonts lists them (port of Equicord's FontLoader)
// @version 1.0.0
// @author sunbird-equicord-ports

const S = phoenix.settings.define({
  main: { type: "text", title: "Main font", description: "Replaces gg sans. Use /fonts to see the installed names. Empty keeps Discord's.", default: "", onChange: () => apply() },
  mono: { type: "text", title: "Code font", description: "Replaces gg sans mono in code blocks.", default: "", onChange: () => apply() },
});

function apply() {
  if (!phoenix.fonts?.supported?.()) return phoenix.log.warn("FontLoader: this Discord build's text can't be restyled");
  const main = String(S.main || "").trim(), mono = String(S.mono || "").trim();
  if (!main && !mono) return phoenix.fonts.clear();
  phoenix.fonts.set({ ...(main && { main }), ...(mono && { mono }) });
}
apply();
phoenix.onUnload(() => phoenix.fonts?.clear?.());

phoenix.commands.register({
  name: "fonts",
  description: "List installed font families, optionally only those containing some text",
  options: [{ name: "filter", description: "Part of a family name", type: "string" }],
  execute(args, ctx) {
    if (!phoenix.fonts?.supported?.()) return void ctx.reply("This Discord build's text can't be restyled.");
    const q = String(args ?? "").trim().toLowerCase();
    const all = phoenix.fonts.list().filter((f) => !q || f.toLowerCase().includes(q));
    if (!all.length) return void ctx.reply("No installed font matches.");
    ctx.reply(`${all.length} font${all.length === 1 ? "" : "s"}${all.length > 40 ? " (first 40)" : ""}:\n${all.slice(0, 40).join("\n")}`);
  },
});
