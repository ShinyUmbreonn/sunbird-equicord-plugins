// @description Tells you when someone starts or stops watching your stream, and lists who is watching: /watching (port of Equicord's WhosWatching)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const S = phoenix.settings.define({
  joins: { type: "switch", title: "Say when someone starts watching", default: true },
  leaves: { type: "switch", title: "Say when someone stops watching", default: false },
});
let me = null, watching = null; // null while you aren't streaming
const refresh = () => phoenix.discord.me().then((u) => { me = u?.id; }).catch(() => {});
refresh();
phoenix.onAccountSwitch?.(() => { watching = null; refresh(); });
const mine = (key) => String(key ?? "").endsWith(`:${phoenix.here?.()?.userId ?? me}`);

const names = new Map();
async function name(id) {
  if (!names.has(id)) {
    const [row] = await phoenix.stores.sql("SELECT CAST(v AS TEXT) AS v FROM users WHERE k = ?", id).catch(() => []);
    const u = row ? JSON.parse(row.v) : null;
    if (u) names.set(id, u.global_name || u.username);
  }
  return names.get(id) ?? "Someone";
}
const say = async (ids, what) => { if (ids.length) phoenix.ui.toast(`${(await Promise.all(ids.map(name))).join(", ")} ${what} watching`); };

const on = (event, fn) => { const sig = phoenix.gateway[event]; if (sig) phoenix.on(sig, (p) => { if (mine(p?.stream_key)) fn(p); }); };
function update(p) {
  const now = new Set((p.viewer_ids ?? []).filter((id) => id !== (phoenix.here?.()?.userId ?? me))), old = watching ?? new Set();
  watching = now;
  if (S.joins) say([...now].filter((id) => !old.has(id)), "started");
  if (S.leaves) say([...old].filter((id) => !now.has(id)), "stopped");
}
on("streamCreate", update);
on("streamUpdate", update);
on("streamDelete", () => { watching = null; });

phoenix.commands.register({
  name: "watching",
  description: "Who is watching your stream",
  execute(_args, ctx) {
    if (!watching) return void ctx.reply("You aren't streaming.");
    Promise.all([...watching].map(name)).then((l) => ctx.reply(l.length ? `${l.length} watching: ${l.join(", ")}` : "Nobody is watching."));
  },
});
