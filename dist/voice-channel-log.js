// @description Logs who joins, leaves and moves between voice channels, shows /voicelog, and can notify you about the channel you're in (port of Equicord's VoiceChannelLog)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const S = phoenix.settings.define({
  notify: { type: "switch", title: "Notify about my channel", description: "A banner when someone joins or leaves the voice channel you're in", default: false },
  keep: { type: "number", title: "Entries to keep", default: 500 },
});

const channelOf = new Map(); // user id -> the channel they were last seen in
let me = null;
const refresh = () => phoenix.discord.me().then((u) => { me = u; }).catch(() => {});
refresh();
phoenix.onAccountSwitch?.(refresh);
const myId = () => phoenix.here?.()?.userId ?? me?.id;

let log = phoenix.storage.get("log") ?? [], dirty = false;
const flush = () => { if (dirty) { dirty = false; phoenix.storage.set("log", log); } };
phoenix.onUnload(flush);
function add(entry) {
  log = [...log, entry].slice(-Math.max(10, Number(S.keep) || 500));
  if (!dirty) { dirty = true; phoenix.sleep(5000).then(flush); } // a busy server would rewrite the file all the time
}

const names = new Map();
async function nameOf(v) {
  const said = v.member?.nick ?? v.member?.user?.global_name ?? v.member?.user?.username;
  if (said) names.set(v.user_id, said);
  if (!names.has(v.user_id)) {
    const [r] = await phoenix.stores.sql("SELECT CAST(v AS TEXT) AS v FROM users WHERE k = ?", v.user_id).catch(() => []);
    const u = r ? JSON.parse(r.v) : null;
    if (u) names.set(v.user_id, u.global_name || u.username);
  }
  return names.get(v.user_id) ?? v.user_id;
}

async function seen(v, guild) {
  if (!v?.user_id) return;
  const before = channelOf.get(v.user_id) ?? null, after = v.channel_id ?? null;
  if (before === after) return; // mute, deafen and camera changes
  after ? channelOf.set(v.user_id, after) : channelOf.delete(v.user_id);
  const at = Date.now(), mine = channelOf.get(myId());
  const name = await nameOf(v);
  add({ at, user: v.user_id, name, kind: !before ? "joined" : !after ? "left" : "moved", from: before, to: after, guild: v.guild_id ?? guild ?? null });
  if (S.notify && v.user_id !== myId() && mine && (after === mine || before === mine)) phoenix.ui.notify({ title: `${name} ${after === mine ? "joined" : "left"} your voice channel`, durationMs: 4000 });
}
const { voiceStateUpdate, voiceStateUpdateBatch, guildCreate } = phoenix.gateway;
if (!voiceStateUpdate) phoenix.log.warn("VoiceChannelLog: this Discord build doesn't pass voice state updates to plugins, so nothing will be logged");
else phoenix.on(voiceStateUpdate, (v) => { seen(v); });
if (voiceStateUpdateBatch) phoenix.on(voiceStateUpdateBatch, (b) => { for (const v of b?.updated_voice_states ?? []) seen(v, b.guild_id); });
// People already in a channel when a server loads didn't just join.
if (guildCreate) phoenix.on(guildCreate, (g) => { for (const v of g?.voice_states ?? []) if (v.channel_id) channelOf.set(v.user_id, v.channel_id); });

const line = (e, where) => `${new Date(e.at).toLocaleString()}  ${e.name} ${e.kind}${where ? ` ${where}` : ""}`;
phoenix.ui.addMenuAction?.({
  target: "channel",
  label: "Voice Log",
  visible: (ctx) => log.some((e) => e.from === (ctx.channelId ?? ctx.id) || e.to === (ctx.channelId ?? ctx.id)),
  async onPress(ctx) {
    const id = ctx.channelId ?? ctx.id;
    const here = log.filter((e) => e.from === id || e.to === id).reverse().slice(0, 200).map((e) => line({ ...e, kind: e.to === id ? "joined" : "left" })).join("\n");
    if ((await phoenix.ui.showSheet({ title: "Voice Log", text: here, options: ["Copy"] })) === 0) phoenix.ui.copy(here);
  },
});

phoenix.commands.register({
  name: "voicelog",
  description: "Recent voice channel joins, leaves and moves",
  options: [{ name: "count", description: "How many entries (default 15)", type: "integer", minValue: 1, maxValue: 50 }, { name: "user", description: "Only this person", type: "user" }],
  execute(args, ctx) {
    const n = Math.min(Math.max(parseInt(ctx.options?.count ?? args, 10) || 15, 1), 50), who = ctx.options?.user;
    const part = log.filter((e) => !who || e.user === who).slice(-n);
    if (!part.length) return void ctx.reply(voiceStateUpdate ? "Nothing logged yet." : "This Discord build doesn't pass voice updates to plugins.");
    ctx.reply(part.map((e) => `<t:${Math.round(e.at / 1000)}:T> **${e.name}** ${e.kind} ${e.kind === "moved" ? `<#${e.from}> → <#${e.to}>` : `<#${e.to ?? e.from}>`}`).join("\n"));
  },
});
