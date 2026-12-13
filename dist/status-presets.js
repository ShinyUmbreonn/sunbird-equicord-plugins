// @description /customstatus sets your custom status with an optional timeout (30s, 5m, 2h, 1d, 2w, 2mo) and saves, lists and reapplies status presets (ports of Equicord's StatusPresets and CustomStatusTimeouts)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord

const UNITS = { s: 1e3, m: 6e4, h: 36e5, d: 864e5, w: 6048e5, mo: 2592e6 };
const USAGE =
  "Usage: /customstatus [30s|5m|2h|1d|2w|2mo] <text> · clear · save <name> · use <name> · list · delete <name>\n" +
  "Presets keep the text, emoji and timeout of your current status.";

const presets = () => phoenix.storage.get("presets") ?? {};

function parseDuration(token) {
  const m = /^(\d+(?:\.\d+)?)(mo|[smhdw])$/i.exec(token);
  return m ? Number(m[1]) * UNITS[m[2].toLowerCase()] : null;
}

async function setStatus(custom_status) {
  const res = await phoenix.discord.patch("/users/@me/settings", { custom_status });
  if (!res.ok) throw new Error(`Discord answered HTTP ${res.status}`);
}

phoenix.commands.register({
  name: "customstatus",
  description: "Set your custom status, with a timeout, or use a saved preset",
  options: [{ name: "args", description: "[duration] text | clear | save/use/delete name | list", type: "text" }],
  async execute(args, ctx) {
    const text = args.trim();
    const [first, ...restParts] = text.split(/\s+/);
    const rest = restParts.join(" ");
    try {
      if (!text) return void ctx.reply(USAGE);

      if (first === "clear") {
        await setStatus(null);
        return void ctx.reply("Custom status cleared.");
      }
      if (first === "list") {
        const names = Object.keys(presets());
        return void ctx.reply(names.length ? names.map((n) => `• **${n}**: ${presets()[n].text ?? ""}`).join("\n") : "No presets saved yet.");
      }
      if (first === "delete") {
        const all = presets();
        if (!rest || !all[rest]) return void ctx.reply(`No preset called "${rest}".`);
        delete all[rest];
        phoenix.storage.set("presets", all);
        return void ctx.reply(`Deleted preset "${rest}".`);
      }
      if (first === "save") {
        if (!rest) return void ctx.reply(USAGE);
        const res = await phoenix.discord.get("/users/@me/settings");
        const cs = res.ok ? res.json().custom_status : null;
        if (!cs) return void ctx.reply("You have no custom status to save. Set one first.");
        // Keep the length of the timeout, not the moment it ends.
        const duration = cs.expires_at ? Math.max(0, new Date(cs.expires_at).getTime() - Date.now()) : null;
        phoenix.storage.set("presets", { ...presets(), [rest]: { text: cs.text, emoji_id: cs.emoji_id, emoji_name: cs.emoji_name, duration } });
        return void ctx.reply(`Saved preset "${rest}".`);
      }
      if (first === "use") {
        const p = presets()[rest];
        if (!p) return void ctx.reply(`No preset called "${rest}".`);
        await setStatus({
          text: p.text ?? null,
          emoji_id: p.emoji_id ?? null,
          emoji_name: p.emoji_name ?? null,
          expires_at: p.duration ? new Date(Date.now() + p.duration).toISOString() : null,
        });
        return void ctx.reply(`Status set from "${rest}".`);
      }

      // /customstatus [duration] text
      const duration = parseDuration(first);
      const body = duration === null ? text : rest;
      if (!body) return void ctx.reply(USAGE);
      await setStatus({ text: body.slice(0, 128), expires_at: duration ? new Date(Date.now() + duration).toISOString() : null });
      ctx.reply(duration ? `Status set for ${first}.` : "Status set.");
    } catch (e) {
      ctx.reply(`Couldn't change your status: ${e.message}`);
    }
  },
});
