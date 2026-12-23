// @description Pick a color for chosen users, shown by tinting their messages or a dot after their name; /usercolor sets one (port of Equicord's CustomUserColors)
// @version 1.1.0
// @author sunbird-equicord-ports

const redraw = (id) => { tint.update?.(); dot?.update?.(id); };
const S = phoenix.settings.define({
  style: { type: "select", title: "Where to show the color", options: [{ value: "tint", label: "Name and text" }, { value: "text", label: "Text only" }, { value: "dot", label: "A dot after the name" }], default: "tint", onChange: () => redraw() },
  colors: { type: "text", multiline: true, title: "Colors", description: "One per line: userId = #rrggbb. /usercolor and the right-click menu add to these.", default: "", onChange: () => redraw() },
});

const HEX = /^#?([0-9a-f]{6})$/i;
const NAMED = { Red: "#ed4245", Orange: "#f0883e", Yellow: "#fee75c", Green: "#57f287", Teal: "#1abc9c", Blue: "#5865f2", Purple: "#9b59b6", Pink: "#eb459e" };
const toHex = (s) => { const q = String(s ?? "").trim(), n = Object.keys(NAMED).find((k) => k.toLowerCase() === q.toLowerCase()); return n ? NAMED[n] : HEX.test(q) ? `#${HEX.exec(q)[1].toLowerCase()}` : null; };
const toArgb = (hex) => (0xff000000 | parseInt(hex.slice(1), 16)) >>> 0;
const saved = () => phoenix.storage.get("colors") ?? {};
function table() {
  const t = {};
  for (const line of String(S.colors || "").split("\n")) {
    const [id, value] = line.split("=").map((x) => x.trim()), hex = toHex(value);
    if (id && hex) t[id] = hex;
  }
  return { ...t, ...saved() };
}
const colorOf = (id) => { const hex = id && table()[id]; return hex ? toArgb(hex) : null; };
function set(id, hex) {
  const all = saved();
  if (hex) all[id] = hex; else delete all[id];
  phoenix.storage.set("colors", all);
  redraw(id);
}

const tint = phoenix.ui.addMessageAccessory({
  placement: "content",
  render(ctx) {
    const c = S.style === "dot" ? null : colorOf(ctx.message?.author?.id);
    return c === null ? null : S.style === "text" ? { text: "", textColor: c } : { text: "", tint: c };
  },
});
const dot = phoenix.ui.addMessageHeaderDecoration?.({
  render: ({ userId }) => { const c = S.style === "dot" ? colorOf(userId) : null; return c === null ? null : { text: "●", color: c }; },
});

phoenix.ui.addMenuAction?.({
  target: "user", label: "Message Color",
  children: [...Object.entries(NAMED).map(([label, hex]) => ({ label, onPress: (ctx) => set(ctx.userId ?? ctx.id, hex) })), { label: "None", danger: true, onPress: (ctx) => set(ctx.userId ?? ctx.id, null) }],
});

const who = { name: "user", description: "Who", type: "user", required: true };
phoenix.commands.register({
  name: "usercolor",
  description: "Colors for people's messages",
  subcommands: [
    { name: "set", description: "Give someone a color", options: [who, { name: "color", description: "#rrggbb or a name such as teal", type: "text", required: true, autocomplete: (typed) => Object.entries(NAMED).filter(([n]) => n.toLowerCase().includes(typed.toLowerCase())).map(([n, value]) => ({ name: `${n} (${value})`, value })) }] },
    { name: "clear", description: "Take someone's color away", options: [who] },
    { name: "list", description: "Everyone with a color" },
  ],
  execute(_args, ctx) {
    const [sub] = ctx.subcommand ?? [], id = ctx.options?.user;
    if (sub === "set") {
      const hex = toHex(ctx.options.color);
      if (!hex) return void ctx.reply("That isn't a color. Write one like `#3ba55d`.");
      set(id, hex);
      return void ctx.reply(`<@${id}> is now ${hex}.`);
    }
    if (sub === "clear") { set(id, null); return void ctx.reply(table()[id] ? "That color is in this plugin's settings; remove its line there." : `Cleared the color for <@${id}>.`); }
    const rows = Object.entries(table()).map(([k, v]) => `<@${k}> ${v}`);
    ctx.reply(rows.length ? rows.join("\n") : "No colors set.");
  },
});
