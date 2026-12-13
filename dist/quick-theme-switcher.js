// @description /theme lists your installed themes and switches between them; /theme off goes back to Discord's colors (port of Equicord's QuickThemeSwitcher)
// @version 1.0.0
// @author sunbird-equicord-ports

phoenix.commands.register({
  name: "theme",
  description: "Switch theme: a name, off, reload, or nothing to list them",
  options: [{ name: "name", description: "Theme name or id, off, or reload", type: "string" }],
  execute(args, ctx) {
    if (!phoenix.themes?.supported?.()) return void ctx.reply("This Discord build can't be themed.");
    const q = String(args ?? "").trim();
    const themes = phoenix.themes.list();
    const active = (t) => (t.active ? " (active)" : "");
    if (!q) {
      if (!themes.length) return void ctx.reply("No themes installed. Put .theme.css files in Sunbird's themes folder.");
      return void ctx.reply(`Themes:\n${themes.map((t) => `• ${t.name}${active(t)}`).join("\n")}`);
    }
    const word = q.toLowerCase();
    if (word === "off" || word === "none" || word === "clear") { phoenix.themes.clear(); return void ctx.reply("Back to Discord's colors."); }
    if (word === "reload") return void ctx.reply(phoenix.themes.reload() ? "Theme reloaded." : "No theme from this plugin to reload.");
    const hit = themes.find((t) => t.id.toLowerCase() === word || t.name.toLowerCase() === word) ?? themes.find((t) => t.name.toLowerCase().includes(word) || t.id.toLowerCase().includes(word));
    if (!hit) return void ctx.reply(`No theme matches "${q}". /theme lists them.`);
    phoenix.themes.apply(hit.id);
    ctx.reply(`Theme: ${hit.name}`);
  },
});
