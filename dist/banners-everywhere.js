// @description Shows people's profile banners behind their name in the member list, once you have opened their profile. Can also use USRBG banners (port of Equicord's BannersEverywhere)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord http
// @platform desktop

const settings = phoenix.settings.define({
  preferNameplate: { type: "switch", title: "Keep nameplates", description: "Someone with a nameplate keeps it instead of getting their banner", default: false },
  usrbg: { type: "switch", title: "USRBG banners", description: "Also use the banners people set with USRBG. Downloads its list, and sends nothing about who you see", default: false, onChange: (on) => { if (on) loadUsrbg(); } },
});
const banners = phoenix.storage.get("banners") ?? {}; // user id → banner hash, from profiles you opened
let bg = null;

const hex = (s) => { let out = ""; for (let i = 0; i < s.length; i++) out += s.charCodeAt(i).toString(16).padStart(2, "0"); return out; };
function url(id) {
  if (settings.usrbg && bg?.users?.[id]) return `${bg.endpoint}/${bg.bucket}/${bg.prefix}${id}?${bg.users[id]}`;
  return banners[id] ? `https://cdn.discordapp.com/banners/${id}/${banners[id]}.png?size=480` : null;
}
// A nameplate is the one picture Phoenix draws in a member row. It asks for {asset}{file name}, and Sunbird fetches the https
// address spelled after phx_u_ instead, up to the dot.
const nameplate = (src) => ({ asset: `banners/badge-icons/phx_u_${hex(src)}.`, sku_id: "0", label: "", palette: "black", expires_at: null });

function dress(member) {
  const user = member?.user, src = user?.id && url(user.id);
  if (!src || (settings.preferNameplate && (member.collectibles?.nameplate ?? user.collectibles?.nameplate))) return false;
  user.collectibles = { ...user.collectibles, nameplate: nameplate(src) };
  if (member.collectibles?.nameplate) member.collectibles = { ...member.collectibles, nameplate: nameplate(src) };
  return true;
}
function list(p) {
  let hit = false;
  for (const op of p.ops ?? []) for (const it of [...(op.items ?? []), op.item]) if (it?.member && dress(it.member)) hit = true;
  for (const m of p.members ?? []) if (dress(m.member?.user ? m.member : m)) hit = true;
  return hit ? p : undefined;
}
for (const name of ["guildMemberListUpdate", "threadMemberListUpdate", "guildMembersChunk"]) if (phoenix.gateway[name]) phoenix.hook(phoenix.gateway[name], { before: list });
phoenix.hook(phoenix.gateway.guildMemberUpdate, { before: (m) => (dress(m) ? m : undefined) });

phoenix.discord.onResponse({ method: "GET", pathPrefix: "/users/", pathSuffix: "/profile" }, (res) => {
  if (res.status >= 300) return;
  const p = res.json(), id = p?.user?.id, hash = p?.user?.banner ?? p?.user_profile?.banner ?? null;
  if (!id || (banners[id] ?? null) === hash) return;
  delete banners[id];
  if (hash) banners[id] = hash;
  const ids = Object.keys(banners);
  for (const old of ids.slice(0, Math.max(0, ids.length - 5000))) delete banners[old];
  phoenix.storage.set("banners", banners);
});
async function loadUsrbg() {
  try {
    const res = await phoenix.fetch("https://usrbg.is-hardly.online/users");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    bg = res.json();
  } catch (e) { phoenix.log.warn(`BannersEverywhere: USRBG didn't load: ${e.message}`); }
}
if (settings.usrbg) loadUsrbg();
