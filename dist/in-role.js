// @description Lists the members who have a role: /inrole (port of Equicord's InRole)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const clean = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
async function names(guild, ids) {
  const out = new Map(), marks = (a) => a.map(() => "?").join(",");
  try {
    for (const r of await phoenix.stores.sql(`SELECT k, CAST(v AS TEXT) AS v FROM users WHERE k IN (${marks(ids)})`, ...ids)) { const u = JSON.parse(r.v); out.set(u.id, u.global_name || u.username); }
    for (const r of await phoenix.stores.sql(`SELECT k, json_extract(CAST(v AS TEXT), '$.nick') AS nick FROM members WHERE k IN (${marks(ids)})`, ...ids.map((i) => `${guild}:${i}`))) if (r.nick) out.set(r.k.split(":")[1], r.nick);
  } catch (e) { phoenix.log.debug(`InRole: ${e?.message ?? e}`); }
  return out;
}

phoenix.commands.register({
  name: "inrole",
  description: "List the members who have a role",
  options: [{ name: "role", description: "The role", type: "role", required: true }],
  async execute(args, ctx) {
    const guild = phoenix.here?.()?.guildId, role = String(ctx.options?.role ?? args).replace(/\D/g, "");
    if (!guild) return ctx.reply("Open a channel of the server first.");
    try {
      const res = await phoenix.discord.get(`/guilds/${guild}/roles/${role}/member-ids`);
      if (!res.ok) return ctx.reply(role === guild ? "Everyone has that role." : `Couldn't load the members (HTTP ${res.status}).`);
      const ids = res.json();
      if (!ids.length) return ctx.reply("Nobody has that role.");
      const known = await names(guild, ids);
      const list = ids.map((id) => clean(known.get(id)) || id).sort((a, b) => a.localeCompare(b));
      const more = ids.length >= 100 ? " (Discord lists the first 100)" : "";
      const pick = await phoenix.ui.showSheet({ title: `${ids.length} member${ids.length === 1 ? "" : "s"}${more}`, text: list.join("\n"), options: ["Copy names", "Copy ids"] });
      if (pick >= 0) { phoenix.ui.copy((pick ? ids : list).join("\n")); phoenix.ui.toast("Copied"); }
    } catch (e) { ctx.reply(`Couldn't load the members: ${e?.message ?? e}`); }
  },
});
