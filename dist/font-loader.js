// @description Replaces Discord's fonts with any family installed on your system; /fonts lists them (port of Equicord's FontLoader)
// @version 1.1.0
// @author sunbird-equicord-ports

const S = phoenix.settings.define({
  main: { type: "text", title: "Main font", description: "Replaces gg sans. /font picks one from a list instead. Empty keeps Discord's.", default: "", onChange: () => { drop("main"); apply(); } },
  mono: { type: "text", title: "Code font", description: "Replaces gg sans mono in code blocks.", default: "", onChange: () => { drop("mono"); apply(); } },
});
const picked = () => phoenix.storage.get("fonts") ?? {}; // from /font; a name typed in settings later replaces it
const drop = (k) => { const p = picked(); delete p[k]; phoenix.storage.set("fonts", p); };

function apply() {
  if (!phoenix.fonts?.supported?.()) return phoenix.log.warn("FontLoader: this Discord build's text can't be restyled");
  const p = picked(), main = String(p.main ?? S.main ?? "").trim(), mono = String(p.mono ?? S.mono ?? "").trim();
  if (!main && !mono) return phoenix.fonts.clear();
  phoenix.fonts.set({ ...(main && { main }), ...(mono && { mono }) });
}
apply();
phoenix.onUnload(() => phoenix.fonts?.clear?.());

const search = (typed) => { const q = String(typed ?? "").trim().toLowerCase(); return (phoenix.fonts?.list?.() ?? []).filter((f) => f.toLowerCase().includes(q)); };
const font = [{ name: "name", description: "An installed font; leave it out for Discord's own", type: "text", autocomplete: (typed) => search(typed).slice(0, 25) }];
phoenix.commands.register({
  name: "font",
  description: "Discord's fonts",
  subcommands: [
    { name: "main", description: "Change the main font", options: font },
    { name: "code", description: "Change the font of code blocks", options: font },
    { name: "list", description: "Installed fonts", options: [{ name: "filter", description: "Part of a name", type: "text" }] },
  ],
  execute(_args, ctx) {
    if (!phoenix.fonts?.supported?.()) return void ctx.reply("This Discord build's text can't be restyled.");
    const [sub] = ctx.subcommand ?? [];
    if (sub === "list") {
      const all = search(ctx.options?.filter);
      return void ctx.reply(all.length ? `${all.length} font${all.length === 1 ? "" : "s"}${all.length > 40 ? " (first 40)" : ""}:\n${all.slice(0, 40).join("\n")}` : "No installed font matches.");
    }
    const typed = String(ctx.options?.name ?? "").trim(), name = typed && (phoenix.fonts.list().find((f) => f.toLowerCase() === typed.toLowerCase()) ?? search(typed)[0]);
    if (typed && !name) return void ctx.reply(`No installed font matches "${typed}".`);
    phoenix.storage.set("fonts", { ...picked(), [sub === "code" ? "mono" : "main"]: name });
    apply();
    ctx.reply(name ? `Font: ${name}` : "Back to Discord's font.");
  },
});
