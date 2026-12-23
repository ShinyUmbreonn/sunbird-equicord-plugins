// @description Adds Server Info to a server's menu: owner, age, members, boosts, channels, roles, and which of your friends are in it (port of Equicord's ServerInfo)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway
// @platform desktop

const J = "CAST(v AS TEXT)";
const n = (x) => String(x ?? 0).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const created = (id) => new Date(Number((BigInt(id) >> 22n) + 1420070400000n));
const LEVEL = ["None", "Verified email", "Registered for 5 minutes", "Member for 10 minutes", "Verified phone"];
const KIND = { 0: "text", 2: "voice", 4: "categories", 5: "announcement", 13: "stage", 15: "forum", 16: "media" };

async function show(id) {
  const [row] = await phoenix.stores.sql(`SELECT ${J} AS v FROM guilds WHERE k = ?`, id);
  if (!row) return phoenix.ui.toast("Discord hasn't loaded that server yet");
  const g = JSON.parse(row.v), p = g.properties ?? g;
  const [owner] = await phoenix.stores.sql(`SELECT json_extract(${J}, '$.username') AS name FROM users WHERE k = ?`, p.owner_id);
  const kinds = await phoenix.stores.sql(`SELECT json_extract(${J}, '$.type') AS type, count(*) AS n FROM channels WHERE k LIKE ? GROUP BY 1`, `${id}:%`);
  // Only members Discord has loaded are known here, so this can miss some in a big server.
  const people = await phoenix.stores.sql("SELECT json_extract(CAST(r.v AS TEXT), '$.type') AS type, json_extract(CAST(u.v AS TEXT), '$.username') AS name FROM relationships r JOIN members m ON m.k = ? || ':' || r.k LEFT JOIN users u ON u.k = r.k", id);
  const named = (type) => people.filter((x) => x.type === type).map((x) => x.name).filter(Boolean);
  const friends = named(1), blocked = named(2);
  const facts = [
    ["Owner", owner?.name ?? p.owner_id], ["Created", created(id).toLocaleString()], ["You joined", g.joined_at_ms ? new Date(g.joined_at_ms).toLocaleString() : null],
    ["Members", g.member_count ? n(g.member_count) : null], ["Boosts", `${n(p.premium_subscription_count)} (level ${p.premium_tier ?? 0})`],
    ["Channels", kinds.filter((k) => KIND[k.type]).map((k) => `${k.n} ${KIND[k.type]}`).join(", ")], ["Roles", n(Math.max(0, (g.roles?.length ?? 1) - 1))], ["Emojis", n(g.emojis?.length)],
    ["Verification", LEVEL[p.verification_level] ?? null], ["Invite", p.vanity_url_code ? `discord.gg/${p.vanity_url_code}` : null],
  ].filter((f) => f[1]);
  const art = [["Icon", p.icon && `icons/${id}/${p.icon}`], ["Banner", p.banner && `banners/${id}/${p.banner}`], ["Invite background", p.splash && `splashes/${id}/${p.splash}`]].filter((a) => a[1]);
  phoenix.ui.openPage({ title: p.name, sections: [
    ...(p.description ? [{ type: "text", text: p.description }] : []),
    { type: "text", text: facts.map(([k, v]) => `${k}: ${v}`).join("\n") },
    ...(friends.length ? [{ type: "text", title: `Friends here (${friends.length})`, text: friends.join(", ") }] : []),
    ...(blocked.length ? [{ type: "text", title: `Blocked people here (${blocked.length})`, text: blocked.join(", ") }] : []),
    { type: "buttons", buttons: [
      ...art.map(([label, path]) => ({ label: `Open ${label.toLowerCase()}`, onPress: () => phoenix.ui.openUrl?.(`https://cdn.discordapp.com/${path}.png?size=1024`) })),
      { label: "Copy server id", onPress: () => { phoenix.ui.copy(id); phoenix.ui.toast("Copied"); } },
    ] },
  ] });
}

phoenix.ui.addMenuAction?.({ target: "guild", label: "Server Info", onPress: (ctx) => show(ctx.guildId ?? ctx.id).catch((e) => phoenix.ui.toast(`Server Info: ${e?.message ?? e}`)) });
