// @description /theme lists your installed themes and switches between them; /theme off goes back to Discord's colors (port of Equicord's QuickThemeSwitcher)
// @version 1.1.0
// @author sunbird-equicord-ports

const themes = () => (phoenix.themes?.supported?.() ? phoenix.themes.list() : []);
const find = (q) => { const w = q.toLowerCase(), l = themes(); return l.find((t) => t.id.toLowerCase() === w || t.name.toLowerCase() === w) ?? l.find((t) => `${t.name} ${t.id}`.toLowerCase().includes(w)); };

function next(step) {
  const l = themes();
  if (!l.length) return phoenix.ui.toast("No themes installed");
  const t = l[(l.findIndex((x) => x.active) + step + l.length) % l.length];
  phoenix.themes.apply(t.id);
  phoenix.ui.toast(`Theme: ${t.name}`);
}
phoenix.ui.addShortcut?.({ key: "t", ctrl: true, alt: true, run: () => next(1) });

phoenix.commands.register({
  name: "theme",
  description: "Switch theme: a name, off, reload, or nothing to list them (Ctrl+Alt+T for the next one)",
  options: [{ name: "name", description: "Theme name, off, or reload", type: "text",
    autocomplete: (typed) => [...themes().map((t) => ({ name: `${t.name}${t.active ? " (active)" : ""}`.slice(0, 100), value: t.id })), { name: "off", value: "off" }, { name: "reload", value: "reload" }].filter((x) => x.name.toLowerCase().includes(typed.toLowerCase())) }],
  execute(args, ctx) {
    if (!phoenix.themes?.supported?.()) return void ctx.reply("This Discord build can't be themed.");
    const q = String(ctx.options?.name ?? args ?? "").trim(), word = q.toLowerCase();
    if (!q) {
      const l = themes();
      return void ctx.reply(l.length ? `Themes:\n${l.map((t) => `• ${t.name}${t.active ? " (active)" : ""}`).join("\n")}` : "No themes installed. Put .theme.css files in Sunbird's themes folder.");
    }
    if (word === "off" || word === "none" || word === "clear") { phoenix.themes.clear(); return void ctx.reply("Back to Discord's colors."); }
    if (word === "reload") return void ctx.reply(phoenix.themes.reload() ? "Theme reloaded." : "No theme from this plugin to reload.");
    const hit = find(q);
    if (!hit) return void ctx.reply(`No theme matches "${q}". /theme lists them.`);
    phoenix.themes.apply(hit.id);
    ctx.reply(`Theme: ${hit.name}`);
  },
});
