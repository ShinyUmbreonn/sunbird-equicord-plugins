// @description Lists the group chats you share with someone at the end of their profile (port of Equicord's MutualGroupDMs)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const J = "CAST(v AS TEXT)";
// Phoenix keeps every group in its own cache, so opening a profile asks Discord nothing.
async function groups(userId) {
  const rows = await phoenix.stores.sql(`SELECT ${J} AS v FROM channels WHERE json_extract(${J}, '$.type') = 3 AND instr(${J}, ?) > 0`, `"${userId}"`);
  const found = rows.map((r) => JSON.parse(r.v)).filter((c) => (c.recipient_ids ?? (c.recipients ?? []).map((r) => r.id)).includes(userId));
  const ids = [...new Set(found.filter((c) => !c.name).flatMap((c) => c.recipient_ids ?? []))], names = new Map();
  if (ids.length) for (const r of await phoenix.stores.sql(`SELECT ${J} AS v FROM users WHERE k IN (${ids.map(() => "?").join(",")})`, ...ids)) { const u = JSON.parse(r.v); names.set(u.id, u.global_name || u.username); }
  return found.map((c) => c.name || (c.recipient_ids ?? []).map((id) => names.get(id)).filter(Boolean).join(", ") || "Unnamed group");
}

phoenix.ui.addProfileSection({
  title: "Mutual group chats",
  async render({ userId, currentUserId }) {
    if (!userId || userId === currentUserId) return null;
    try { return (await groups(userId)).join("\n") || null; } catch (e) { phoenix.log.debug(`MutualGroupDMs: ${e?.message ?? e}`); return null; }
  },
});
