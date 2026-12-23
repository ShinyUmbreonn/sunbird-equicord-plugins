// @description /customstatus sets your custom status with an optional timeout (30s, 5m, 2h, 1d, 2w, 2mo) and saves, lists and reapplies status presets (ports of Equicord's StatusPresets and CustomStatusTimeouts)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions discord

const UNITS = { s: 1e3, m: 6e4, h: 36e5, d: 864e5, w: 6048e5, mo: 2592e6 };
const presets = () => phoenix.storage.get("presets") ?? {};

function parseDuration(token) {
  const m = /^(\d+(?:\.\d+)?)\s*(mo|[smhdw])$/i.exec(String(token ?? "").trim());
  return m ? Number(m[1]) * UNITS[m[2].toLowerCase()] : null;
}
async function setStatus(custom_status) {
  const res = await phoenix.discord.patch("/users/@me/settings", { custom_status });
  if (!res.ok) throw new Error(`Discord answered HTTP ${res.status}`);
}
const until = (ms) => (ms ? new Date(Date.now() + ms).toISOString() : null);
// Text like "🎮 Playing" or "<:name:id> Playing" gives the status that emoji.
function status(text, ms) {
  const custom = /^<a?:(\w+):(\d+)>\s*/.exec(text), plain = custom ? null : /^(\p{Extended_Pictographic}(?:\ufe0f|\u200d\p{Extended_Pictographic})*\ufe0f?)\s*/u.exec(text);
  return { text: text.slice((custom ?? plain)?.[0].length ?? 0).slice(0, 128) || null, emoji_id: custom?.[2] ?? null, emoji_name: custom?.[1] ?? plain?.[1] ?? null, expires_at: until(ms) };
}
async function use(name) {
  const p = presets()[name];
  if (!p) throw new Error(`there is no preset called "${name}"`);
  await setStatus({ text: p.text ?? null, emoji_id: p.emoji_id ?? null, emoji_name: p.emoji_name ?? null, expires_at: until(p.duration) });
}

// The presets are also in the menu where you pick your status.
let rows = [];
function menu() {
  for (const r of rows.splice(0)) r();
  const names = Object.keys(presets());
  if (!names.length) return;
  try {
    rows.push(phoenix.ui.addMenuAction?.({ target: "status", label: "Status Presets", children: names.slice(0, 20).map((name) => ({ label: name, onPress: () => use(name).then(() => phoenix.ui.toast(`Status: ${name}`)).catch((e) => phoenix.ui.toast(e.message)) })) }) ?? (() => {}));
  } catch (e) { phoenix.log.debug(`StatusPresets: ${e.message}`); }
}
menu();

const suggest = (typed) => Object.keys(presets()).filter((n) => n.toLowerCase().includes(typed.toLowerCase()));
const name = (description, extra) => [{ name: "name", description, type: "text", required: true, ...extra }];
phoenix.commands.register({
  name: "customstatus",
  description: "Your custom status, and presets of it",
  subcommands: [
    { name: "set", description: "Set your custom status", options: [{ name: "text", description: "Start with an emoji to give it one", type: "text", required: true }, { name: "for", description: "How long: 30m, 2h, 1d, 1w", type: "text" }] },
    { name: "clear", description: "Remove your custom status" },
    { name: "save", description: "Save your current status as a preset", options: name("What to call it", { maxLength: 40 }) },
    { name: "use", description: "Use a preset", options: name("Which one", { autocomplete: suggest }) },
    { name: "delete", description: "Delete a preset", options: name("Which one", { autocomplete: suggest }) },
    { name: "list", description: "Your presets" },
  ],
  async execute(_args, ctx) {
    const [sub] = ctx.subcommand ?? [], o = ctx.options ?? {}, all = presets();
    try {
      if (sub === "set") {
        const ms = o.for === undefined ? null : parseDuration(o.for);
        if (o.for !== undefined && !ms) return void ctx.reply("Write the time like `30m`, `2h`, `1d` or `1w`.");
        await setStatus(status(String(o.text), ms));
        return void ctx.reply(ms ? `Status set for ${o.for}.` : "Status set.");
      }
      if (sub === "clear") { await setStatus(null); return void ctx.reply("Custom status cleared."); }
      if (sub === "save") {
        const res = await phoenix.discord.get("/users/@me/settings"), cs = res.ok ? res.json().custom_status : null;
        if (!cs) return void ctx.reply("You have no custom status to save. Set one first.");
        // Keep the length of the timeout, not the moment it ends.
        const duration = cs.expires_at ? Math.max(0, new Date(cs.expires_at).getTime() - Date.now()) : null;
        phoenix.storage.set("presets", { ...all, [o.name]: { text: cs.text, emoji_id: cs.emoji_id, emoji_name: cs.emoji_name, duration } });
        menu();
        return void ctx.reply(`Saved preset "${o.name}".`);
      }
      if (sub === "use") { await use(o.name); return void ctx.reply(`Status set from "${o.name}".`); }
      if (sub === "delete") {
        if (!all[o.name]) return void ctx.reply(`No preset called "${o.name}".`);
        delete all[o.name];
        phoenix.storage.set("presets", all);
        menu();
        return void ctx.reply(`Deleted preset "${o.name}".`);
      }
      const names = Object.keys(all);
      ctx.reply(names.length ? names.map((n) => `• **${n}**: ${[all[n].emoji_id ? "" : all[n].emoji_name, all[n].text].filter(Boolean).join(" ")}`).join("\n") : "No presets saved yet.");
    } catch (e) { ctx.reply(`Couldn't change your status: ${e.message}`); }
  },
});
