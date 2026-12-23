// @description Tells you when someone removes you as a friend, or you leave or are removed from a server or group, including while Discord was closed (port of Equicord's RelationshipNotifier)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const S = phoenix.settings.define({
  friends: { type: "switch", title: "Removed friends", default: true },
  requests: { type: "switch", title: "Withdrawn friend requests", default: true },
  servers: { type: "switch", title: "Servers you are no longer in", default: true },
  groups: { type: "switch", title: "Group chats you are no longer in", default: true },
  offline: { type: "switch", title: "Also check what changed while Discord was closed", default: true },
});
const FRIEND = 1, INCOMING = 3;
const J = "CAST(v AS TEXT)";
const mine = new Map(); // what you did yourself a moment ago, which needs no notice

let who = null;
const state = { friends: {}, requests: {}, servers: {}, groups: {} };
const save = () => { if (who) phoenix.storage.set(`seen:${who}`, state); };
const tell = (title, body, image) => phoenix.ui.notify({ title, body, image, durationMs: 0 });
const avatar = (id, hash) => (hash ? `https://cdn.discordapp.com/avatars/${id}/${hash}.png?size=64` : undefined);
const byMe = (key) => Date.now() - (mine.get(key) ?? 0) < 15000;

const LOST = {
  friends: (id, x) => tell(`${x.name} removed you as a friend`, "You are no longer friends.", avatar(id, x.pic)),
  requests: (id, x) => tell(`${x.name} took back their friend request`, undefined, avatar(id, x.pic)),
  servers: (_id, x) => tell(`You are no longer in ${x.name}`, "You were removed, or the server was deleted."),
  groups: (_id, x) => tell(`You are no longer in the group ${x.name}`),
};
function gone(kind, id, own) {
  const x = state[kind][id];
  if (!x) return;
  delete state[kind][id];
  save();
  if (S[kind] && !own) LOST[kind](id, x);
}

const userRow = (u, id) => ({ name: u?.global_name || u?.username || id, pic: u?.avatar ?? null });
async function snapshot() {
  const rel = await phoenix.stores.sql(`SELECT r.k AS id, json_extract(CAST(r.v AS TEXT), '$.type') AS type, CAST(u.v AS TEXT) AS user FROM relationships r LEFT JOIN users u ON u.k = r.k`);
  const guilds = await phoenix.stores.sql(`SELECT k AS id, json_extract(${J}, '$.properties.name') AS name FROM guilds`);
  const groups = await phoenix.stores.sql(`SELECT json_extract(${J}, '$.id') AS id, json_extract(${J}, '$.name') AS name FROM channels WHERE json_extract(${J}, '$.type') = 3`);
  const now = { friends: {}, requests: {}, servers: {}, groups: {} };
  for (const r of rel) if (r.type === FRIEND || r.type === INCOMING) now[r.type === FRIEND ? "friends" : "requests"][r.id] = userRow(r.user ? JSON.parse(r.user) : null, r.id);
  for (const g of guilds) now.servers[g.id] = { name: g.name ?? g.id };
  for (const g of groups) now.groups[g.id] = { name: g.name || "without a name" };
  return now;
}

async function start() {
  const id = phoenix.here?.()?.userId ?? (await phoenix.discord.me().catch(() => null))?.id;
  if (!id) return false;
  const now = await snapshot();
  // An empty cache means Discord hasn't synced yet, not that everyone left.
  if (!Object.keys(now.servers).length && !Object.keys(now.friends).length) return false;
  const before = phoenix.storage.get(`seen:${id}`);
  who = id;
  if (before && S.offline) for (const kind of Object.keys(now)) {
    const lost = Object.keys(before[kind] ?? {}).filter((x) => !(x in now[kind]) && !(kind === "requests" && x in now.friends));
    if (lost.length > 5) { if (S[kind]) tell(`${lost.length} ${kind === "requests" ? "friend requests" : kind} are gone since last time`, lost.slice(0, 20).map((x) => before[kind][x].name).join(", ")); }
    else for (const x of lost) if (S[kind]) LOST[kind](x, before[kind][x]);
  }
  Object.assign(state, now);
  save();
  return true;
}
let run = 0;
async function begin() {
  const turn = ++run;
  who = null;
  await phoenix.sleep(20000); // the cache is brought up to date first
  for (let i = 0; i < 30 && turn === run; i++) { try { if (await start()) return; } catch (e) { phoenix.log.debug(`RelationshipNotifier: ${e?.message ?? e}`); } await phoenix.sleep(10000); }
}
begin();
phoenix.onAccountSwitch?.(begin);
phoenix.onUnload(() => { run = -1; });

const on = (name, fn) => { const sig = phoenix.gateway[name]; if (sig) phoenix.on(sig, (p) => { if (p) fn(p); }); };
const known = (r) => { const id = r.user_id ?? r.id; if (r.type === FRIEND) { delete state.requests[id]; state.friends[id] = userRow(r.user, id); } else if (r.type === INCOMING) state.requests[id] = userRow(r.user, id); save(); };
on("relationshipAdd", known);
on("relationshipRemove", (r) => { const id = r.user_id ?? r.id, own = byMe(`user:${id}`); gone("friends", id, own); gone("requests", id, own); });
on("guildCreate", (g) => { state.servers[g.id] = { name: g.name ?? g.properties?.name ?? g.id }; save(); });
on("guildDelete", (g) => { if (!g.unavailable) gone("servers", g.id, byMe(`guild:${g.id}`)); });
on("channelCreate", (c) => { if (c.type === 3) { state.groups[c.id] = { name: c.name || "without a name" }; save(); } });
on("channelDelete", (c) => { if (c.type === 3) gone("groups", c.id, byMe(`channel:${c.id}`)); });

// Requests this client makes itself: unfriending, leaving, closing a group.
phoenix.discord.onRequest({ method: "DELETE" }, (req) => {
  const m = /^\/users\/@me\/(relationships|guilds)\/(\d+)|^\/(channels|guilds)\/(\d+)$/.exec(req.path.split("?")[0]);
  if (m) mine.set(`${{ relationships: "user", guilds: "guild", channels: "channel" }[m[1] ?? m[3]]}:${m[2] ?? m[4]}`, Date.now());
});
phoenix.discord.onRequest({ method: "PUT", pathPrefix: "/users/@me/relationships/" }, (req) => { const id = /(\d+)$/.exec(req.path.split("?")[0])?.[1]; if (id) mine.set(`user:${id}`, Date.now()); });
