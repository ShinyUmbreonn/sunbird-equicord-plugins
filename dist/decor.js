// @description Shows the avatar decorations people picked with Decor, in chat, member lists and profiles. Asks decor.fieryflames.dev about the ids of people you see. Picking your own is done in Equicord or Vencord (port of Vencord's Decor)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord http
// @platform desktop

const API = "https://decor.fieryflames.dev/api/users", CDN = "https://ugc.decor.fieryflames.dev";
const FRESH = 4 * 3600e3, BATCH = 80, SKU = "100101099111114";
const known = new Map(Object.entries(phoenix.storage.get("known") ?? {}).map(([id, hash]) => [id, { hash, at: 0 }]));
const waiting = new Map(); // id → the member to draw again, or null
let running = false;

const hex = (s) => { let out = ""; for (let i = 0; i < s.length; i++) out += s.charCodeAt(i).toString(16).padStart(2, "0"); return out; };
// Phoenix asks for {cdn}/avatar-decoration-presets/{asset}.png, and Sunbird fetches the https address spelled after phx_u_ instead.
const decoration = (hash) => ({ asset: `decor/badge-icons/phx_u_${hex(`${CDN}/${hash}.png`)}`, sku_id: SKU, expires_at: null });

function dress(user, member, guild) {
  const k = known.get(user.id);
  if ((!k || Date.now() - k.at > FRESH) && !waiting.get(user.id)) waiting.set(user.id, member && guild ? { ...member, user, guild_id: guild } : null);
  if (!k?.hash) return false;
  user.avatar_decoration_data = decoration(k.hash);
  if (member?.avatar_decoration_data) member.avatar_decoration_data = decoration(k.hash);
  return true;
}
const NEST = ["author", "user", "users", "mentions", "referenced_message", "message_snapshots", "message", "messages", "members", "member", "guild_member", "recipients", "ops", "items", "item", "added_members"];
function walk(x, guild, depth = 0) {
  if (!x || typeof x !== "object" || depth > 8) return false;
  let hit = false;
  if (Array.isArray(x)) { for (const y of x) if (walk(y, guild, depth + 1)) hit = true; return hit; }
  const own = x.user?.id && x.user.username !== undefined;
  if (own) hit = dress(x.user, x, guild);
  else if (x.id && x.username !== undefined) hit = dress(x, null, null);
  for (const key of NEST) if (x[key] && !(own && key === "user") && walk(x[key], guild, depth + 1)) hit = true;
  return hit;
}
async function ask() {
  if (running) return;
  running = true;
  try {
    await phoenix.sleep(400); // a screen of people arrives as many events
    while (waiting.size) {
      const batch = [...waiting].slice(0, BATCH), ids = batch.map(([id]) => id);
      let found;
      try {
        const res = await phoenix.fetch(`${API}?ids=${encodeURIComponent(JSON.stringify(ids))}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        found = res.json();
      } catch (e) { phoenix.log.warn(`Decor: ${e.message}`); await phoenix.sleep(60000); waiting.clear(); break; }
      let changed = false;
      for (const [id, member] of batch) {
        waiting.delete(id);
        const hash = found[id] ?? null, before = known.get(id)?.hash ?? null;
        known.set(id, { hash, at: Date.now() });
        if (hash === before) continue;
        changed = true;
        // Tell Phoenix about them again, now with the decoration, so what is on screen changes too.
        if (hash && member?.roles) try { member.user.avatar_decoration_data = decoration(hash); phoenix.enqueue(phoenix.gateway.guildMemberUpdate, member); } catch (e) { phoenix.log.debug(`Decor: ${e.message}`); }
      }
      if (changed) phoenix.storage.set("known", Object.fromEntries([...known].filter(([, k]) => k.hash).slice(-3000).map(([id, k]) => [id, k.hash])));
      await phoenix.sleep(300);
    }
  } finally { running = false; }
}
function see(payload) {
  const hit = walk(payload, payload?.guild_id);
  if (waiting.size) ask();
  return hit ? payload : undefined;
}
for (const name of ["messageCreate", "messageUpdate", "guildMemberAdd", "guildMemberUpdate", "guildMembersChunk", "guildMemberListUpdate", "threadMemberListUpdate", "channelCreate"]) {
  if (phoenix.gateway[name]) phoenix.hook(phoenix.gateway[name], { before: see });
}
const reply = (res) => { const body = res.status < 300 ? res.json() : null; return body && see(body) ? { body } : undefined; };
phoenix.discord.onResponse({ method: "GET", pathPrefix: "/channels/", pathIncludes: "/messages" }, reply);
phoenix.discord.onResponse({ method: "GET", pathPrefix: "/users/", pathSuffix: "/profile" }, reply);
