// @description Pick a color for chosen users, shown by tinting their messages or a dot after their name; /usercolor sets one (port of Equicord's CustomUserColors)
// @version 1.0.0
// @author sunbird-equicord-ports

const redraw = () => { tint.update?.(); dot?.update?.(); };
const S = phoenix.settings.define({
  style: { type: "select", title: "Where to show the color", options: [{ value: "tint", label: "Name and text" }, { value: "dot", label: "A dot after the name" }], default: "tint", onChange: redraw },
  colors: { type: "text", multiline: true, title: "Colors", description: "One per line: userId = #rrggbb. /usercolor adds to these.", default: "", onChange: redraw },
});

const HEX = /^#?([0-9a-f]{6})$/i;
const toArgb = (hex) => (0xff000000 | parseInt(HEX.exec(hex)[1], 16)) >>> 0;
function table() {
  const t = {};
  for (const line of String(S.colors || "").split("\n")) {
    const [id, hex] = line.split("=").map((x) => x.trim());
    if (id && hex && HEX.test(hex)) t[id] = hex;
  }
  return { ...t, ...(phoenix.storage.get("colors") ?? {}) };
}
const colorOf = (id) => { const hex = table()[id]; return hex ? toArgb(hex) : null; };

const tint = phoenix.ui.addMessageAccessory({
  placement: "content",
  render(ctx) {
    const c = S.style === "tint" && ctx.message?.author?.id ? colorOf(ctx.message.author.id) : null;
    return c === null ? null : { text: "", tint: c };
  },
});
const dot = phoenix.ui.addMessageHeaderDecoration?.({
  render: ({ userId }) => { const c = S.style === "dot" ? colorOf(userId) : null; return c === null ? null : { text: "●", color: c }; },
});

phoenix.commands.register({
  name: "usercolor",
  description: "Give a user a color: a user id and a hex color, clear to remove it, or nothing to list them",
  options: [{ name: "args", description: "<userId> <#rrggbb|clear>", type: "string" }],
  execute(args, ctx) {
    const [id, value] = String(args ?? "").trim().split(/\s+/);
    const saved = phoenix.storage.get("colors") ?? {};
    if (!id) {
      const t = table();
      const rows = Object.entries(t).map(([k, v]) => `<@${k}> ${v}`);
      return void ctx.reply(rows.length ? rows.join("\n") : "No colors set. /usercolor <userId> <#rrggbb>");
    }
    if (value === "clear") { delete saved[id]; phoenix.storage.set("colors", saved); redraw(); return void ctx.reply(`Cleared the color for <@${id}>.`); }
    if (!value || !HEX.test(value)) return void ctx.reply("Usage: /usercolor <userId> <#rrggbb|clear>");
    saved[id] = "#" + HEX.exec(value)[1].toLowerCase();
    phoenix.storage.set("colors", saved);
    redraw();
    ctx.reply(`<@${id}> is now ${saved[id]}.`);
  },
});
