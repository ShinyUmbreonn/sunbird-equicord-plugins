// @description Message Logger+: deleted messages stay on screen, edits keep their history, ghost pings are caught, and everything is written to the plugin's log file (port of Equicord's MessageLoggerEnhanced)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions gateway discord messages

const S = phoenix.settings.define({
  saveMessages: { type: "switch", title: "Log deleted and edited messages", default: true },
  keepDeleted: { type: "switch", title: "Keep deleted messages on screen", description: "Drops Discord's delete event for logged messages and puts them back when a channel's history reloads.", default: true },
  ignoreSelf: { type: "switch", title: "Ignore my own messages", description: "When off, a message you delete yourself stays on screen too.", default: false },
  ignoreBots: { type: "switch", title: "Ignore bots", default: false },
  ignoreWebhooks: { type: "switch", title: "Ignore webhooks", default: false },
  alwaysLogDirectMessages: { type: "switch", title: "Always log DMs", default: true },
  alwaysLogCurrentChannel: { type: "switch", title: "Always log the open channel", default: true },
  cacheMessagesFromServers: { type: "switch", title: "Log servers too", description: "Off logs servers only when whitelisted or open.", default: true },
  notifyGhostPings: { type: "switch", title: "Banner for ghost pings", default: true },
  whitelistedIds: { type: "text", title: "Always log (ids)", description: "Server, channel or user ids, comma separated.", default: "" },
  blacklistedIds: { type: "text", title: "Never log (ids)", description: "Server, channel or user ids, comma separated. Wins over the whitelist.", default: "" },
  messageLimit: { type: "number", title: "Server entries to keep in the log", description: "0 keeps everything.", default: 500 },
  dmLimit: { type: "number", title: "DM entries to keep in the log", description: "Kept apart from servers so a busy server can't push your DMs out. 0 keeps everything.", default: 5000 },
  cacheLimit: { type: "number", title: "Messages to remember", description: "How many recent messages are held to log them if they're deleted. 0 means no limit.", default: 5000 },
  retainDays: { type: "number", title: "Delete log entries older than (days)", description: "0 keeps them.", default: 0 },
  editsShown: { type: "number", title: "Old versions shown under an edited message", default: 3 },
});

const RED = 0xfff04747, GREY = 0xff8a8e94;
const cache = new Map(); // message id -> slim message, in arrival order
const log = phoenix.storage.get("log") ?? []; // the log file's contents
const byId = new Map(log.map((e) => [e.id, e]));
const guildOf = new Map(); // channel id -> guild id or null
let me = null; // { id }
let openChannel = null;
let alive = true;
const stats = { created: 0, remembered: 0, ignored: {}, updates: 0, deleteSeen: 0, deleteLogged: 0, deletePassed: {}, history: 0, prefilled: 0, prefillBad: 0, reinjected: 0, prefillError: null, missing: [] };
const bump = (o, k) => { o[k] = (o[k] ?? 0) + 1; };
const setMe = (u) => { if (u?.id && !me) me = { id: u.id }; };
const noteCtx = (ctx) => { if (ctx?.channelId) openChannel = ctx.channelId; setMe({ id: ctx?.currentUserId }); };
// me() rejects until the app has made a request of its own, so it is asked again until it answers
(async () => { for (let i = 0; i < 60 && alive && !me; i++) { try { setMe(await phoenix.discord.me()); } catch {} if (!me) await phoenix.sleep(5000).catch(() => {}); } })();

// ---- saving: the storage file is rewritten on every change, so flush at most every 4 s -------------
let dirty = false, waiting = false;
const flush = () => { dirty = false; phoenix.storage.set("log", log); };
function save() {
  dirty = true;
  if (waiting) return;
  waiting = true;
  phoenix.sleep(4000).then(() => { waiting = false; if (dirty) flush(); });
}
phoenix.onUnload(() => { alive = false; if (dirty) flush(); });

function trim() {
  const days = Number(S.retainDays) || 0;
  if (days > 0) {
    const cutoff = Date.now() - days * 864e5;
    for (let i = log.length - 1; i >= 0; i--) if ((log[i].deletedAt ?? log[i].loggedAt) < cutoff) { byId.delete(log[i].id); log.splice(i, 1); }
  }
  // servers and DMs are capped separately, oldest first
  const drop = new Set();
  for (const [isServer, limit] of [[true, Number(S.messageLimit) || 0], [false, Number(S.dmLimit) || 0]]) {
    if (limit <= 0) continue;
    const mine = log.filter((e) => !!e.guildId === isServer);
    for (const e of mine.slice(0, Math.max(0, mine.length - limit))) drop.add(e);
  }
  if (drop.size) {
    const keep = log.filter((e) => !drop.has(e));
    for (const e of drop) byId.delete(e.id);
    log.length = 0;
    log.push(...keep);
  }
}
trim();

// ---- what to log -------------------------------------------------------------------------------------
const list = (s) => String(s || "").split(",").map((x) => x.trim()).filter(Boolean);
function skipReason(m) {
  if (!S.saveMessages) return "logging is off";
  if (!m?.author || !m.id || !m.channel_id) return "incomplete message";
  const type = m.type ?? 0; // Phoenix leaves out a type of 0
  if (type !== 0 && type !== 19 && type !== 20) return "not a chat message";
  if ((m.flags ?? 0) & 64) return "ephemeral";
  if (S.ignoreSelf && me && m.author.id === me.id) return "my own message";
  if (S.ignoreBots && m.author.bot) return "bot";
  if (S.ignoreWebhooks && m.webhook_id) return "webhook";
  const ids = [m.author.id, m.channel_id, m.guild_id].filter(Boolean);
  if (list(S.blacklistedIds).some((x) => ids.includes(x))) return "blacklisted";
  if (!m.guild_id && S.alwaysLogDirectMessages) return null;
  if (list(S.whitelistedIds).some((x) => ids.includes(x))) return null;
  if (S.alwaysLogCurrentChannel && (phoenix.here?.()?.channelId ?? openChannel) === m.channel_id) return null;
  return S.cacheMessagesFromServers && m.guild_id ? null : "server not logged";
}
const wantLog = (m) => skipReason(m) === null;

const slimUser = (u) => ({ id: u.id, username: u.username, global_name: u.global_name ?? null, avatar: u.avatar ?? null, discriminator: u.discriminator ?? "0", bot: !!u.bot });
const slim = (m) => ({
  id: m.id, channel_id: m.channel_id, guild_id: m.guild_id, author: slimUser(m.author), content: m.content ?? "",
  timestamp: m.timestamp, edited_timestamp: m.edited_timestamp ?? null, tts: false, mention_everyone: !!m.mention_everyone,
  mentions: (m.mentions ?? []).map(slimUser), mention_roles: m.mention_roles ?? [],
  attachments: (m.attachments ?? []).map((a) => ({ id: a.id, filename: a.filename, size: a.size, url: a.url, proxy_url: a.proxy_url, content_type: a.content_type, width: a.width, height: a.height })),
  embeds: [], pinned: false, type: m.type ?? 0, flags: m.flags ?? 0, message_reference: m.message_reference, webhook_id: m.webhook_id,
});

function remember(m) {
  const why = skipReason(m);
  if (why) { bump(stats.ignored, why); return false; }
  stats.remembered++;
  cache.delete(m.id);
  cache.set(m.id, slim(m));
  const lim = Math.max(0, Number(S.cacheLimit) || 0);
  if (lim) while (cache.size > lim) cache.delete(cache.keys().next().value);
  return true;
}

function entryFor(m) {
  let e = byId.get(m.id);
  if (!e) {
    e = { id: m.id, channelId: m.channel_id, guildId: m.guild_id ?? null, status: "edited", loggedAt: Date.now(), editHistory: [], message: m };
    log.push(e);
    byId.set(e.id, e);
  }
  return e;
}

const who = (u) => u.global_name || u.username || u.id;
const trunc = (s, n) => { s = String(s ?? "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1) + "…" : s; };
const isGhost = (m) => !!me && m.author.id !== me.id && m.mentions.some((u) => u.id === me.id);

function recordDeleted(m) {
  const e = entryFor(m);
  const ghost = isGhost(m);
  e.message = m;
  e.status = ghost ? "ghost" : "deleted";
  e.deletedAt = Date.now();
  cache.delete(m.id);
  trim();
  save();
  accessory.update?.(m.id);
  if (ghost && S.notifyGhostPings) phoenix.ui.notify({ title: `Ghost ping from ${who(m.author)}`, body: trunc(m.content, 140), durationMs: 8000, accent: RED });
}
const isGone = (id) => { const s = byId.get(id)?.status; return s === "deleted" || s === "ghost"; };

// ---- gateway -------------------------------------------------------------------------------------------
// Every registration is guarded: a Phoenix build without an event, or a hook that throws, turns off only
// that part, and /messagelog debug says which.
function attach(name, sig, how, handler) {
  if (!sig) { stats.missing.push(name); phoenix.log.warn(`MessageLogger+: this Phoenix build has no ${name} event, so that part is off`); return; }
  try { how === "on" ? phoenix.on(sig, handler) : phoenix.hook(sig, handler); }
  catch (e) { stats.missing.push(`${name} (${e?.message ?? e})`); phoenix.log.warn(`MessageLogger+: couldn't listen to ${name}: ${e?.message ?? e}`); }
}
const safely = (what, fn) => (...a) => { try { return fn(...a); } catch (e) { phoenix.log.warn(`MessageLogger+ ${what}: ${e?.message ?? e}`); } };

attach("ready", phoenix.gateway.ready, "on", safely("ready", (r) => setMe(r?.user)));

attach("messageCreate", phoenix.gateway.messageCreate, "on", safely("create", (m) => {
  stats.created++;
  if (m?.guild_id) guildOf.set(m.channel_id, m.guild_id);
  else if (m?.channel_id && !guildOf.has(m.channel_id)) guildOf.set(m.channel_id, null);
  remember(m);
}));

attach("messageUpdate", phoenix.gateway.messageUpdate, "on", safely("update", (m) => {
  stats.updates++;
  if (!m?.id) return;
  const old = cache.get(m.id);
  if (!old) { if (typeof m.content === "string" && m.author) remember(m); return; }
  if (typeof m.content !== "string" || m.content === old.content) return; // embeds loading, pins
  const e = entryFor(old);
  e.editHistory.push({ content: old.content, timestamp: new Date().toISOString() });
  old.content = m.content;
  old.edited_timestamp = m.edited_timestamp ?? new Date().toISOString();
  e.message = old;
  trim();
  save();
  accessory.update?.(m.id);
}));

attach("messageDelete", phoenix.gateway.messageDelete, "hook", {
  before: safely("delete", (p) => {
    stats.deleteSeen++;
    if (isGone(p.id)) return S.keepDeleted ? false : undefined;
    const m = cache.get(p.id);
    if (!m) { bump(stats.deletePassed, "not remembered"); phoenix.log.info(`MessageLogger+: ${p.id} was deleted but never remembered`); return; }
    recordDeleted(m);
    stats.deleteLogged++;
    return S.keepDeleted ? false : undefined;
  }),
});

attach("messageDeleteBulk", phoenix.gateway.messageDeleteBulk, "hook", {
  before: safely("bulk delete", (p) => {
    const rest = [];
    let any = false;
    for (const id of p.ids ?? []) {
      stats.deleteSeen++;
      const m = cache.get(id);
      if (m) { recordDeleted(m); stats.deleteLogged++; }
      if (m || isGone(id)) { any = true; if (S.keepDeleted) continue; }
      rest.push(id);
    }
    if (!any || !S.keepDeleted) return;
    return rest.length ? { ...p, ids: rest } : false;
  }),
});

phoenix.messages.onSend((_text, ctx) => { noteCtx(ctx); });

// ---- Phoenix's own cache: what it has already seen is remembered here too ----------------------------
// A message loaded before this plugin started, or from history, never came through messageCreate, but
// Phoenix kept it in cache.sqlite (key "<channel>:<message>", ids padded to 20 digits).
async function prefill() {
  if (!phoenix.stores?.sql) return;
  const n = Math.min(Math.max(Math.floor(Number(S.cacheLimit)) || 1000, 100), 5000);
  let rows;
  // v is a BLOB, which arrives as an array of bytes unless it is cast to text
  try { rows = await phoenix.stores.sql(`SELECT CAST(v AS TEXT) AS v FROM messages ORDER BY substr(k, 22) DESC LIMIT ${n}`);  }
  catch (e) { stats.prefillError = String(e?.message ?? e); return; }
  stats.prefillError = null;
  for (const r of rows.reverse()) {
    let m;
    try { m = JSON.parse(r.v); } catch { stats.prefillBad++; continue; }
    if (!m?.id || cache.has(m.id) || isGone(m.id)) continue;
    m.type ??= 0;
    if (m.guild_id) guildOf.set(m.channel_id, m.guild_id);
    if (remember(m)) stats.prefilled++;
  }
}
(async () => { while (alive) { await prefill(); await phoenix.sleep(60000).catch(() => {}); } })();

// ---- history: remember what loads, and put logged deletions back ------------------------------------
async function guildFor(channelId) {
  if (guildOf.has(channelId)) return guildOf.get(channelId);
  let g = null;
  try {
    const r = await phoenix.discord.get(`/channels/${channelId}`);
    if (r.ok) g = (await r.json())?.guild_id ?? null;
  } catch {}
  guildOf.set(channelId, g);
  return g;
}

phoenix.discord.onResponse({ method: "GET", pathPrefix: "/channels/", pathSuffix: "/messages" }, async (res) => {
  const m = /^\/channels\/([^/?]+)\/messages(?:\?(.*))?$/.exec(res.path);
  if (!m || res.status !== 200) return;
  const page = res.json();
  if (!Array.isArray(page)) return;
  const channel = m[1];
  const q = Object.fromEntries(String(m[2] ?? "").split("&").filter(Boolean).map((kv) => { const [k, v = ""] = kv.split("="); return [k, v]; }));
  openChannel = channel;
  stats.history++;
  const guild = await guildFor(channel);
  for (const msg of page) remember({ ...msg, channel_id: channel, guild_id: msg.guild_id ?? guild ?? undefined });

  if (!S.keepDeleted) return;
  const gone = log.filter((e) => e.channelId === channel && (e.status === "deleted" || e.status === "ghost"));
  if (!gone.length) return;
  const limit = Number(q.limit) || 50;
  const have = new Set(page.map((x) => x.id));
  let lo = page.length ? BigInt(page[page.length - 1].id) : 0n;
  let hi = page.length ? BigInt(page[0].id) : null;
  if (page.length < limit) lo = 0n; // reached the start of the channel
  if ((!q.before && !q.around && !q.after) || (q.after && page.length < limit)) hi = null; // reached the newest
  const before = q.before ? BigInt(q.before) : null, after = q.after ? BigInt(q.after) : null;
  const back = gone.filter((e) => {
    if (have.has(e.id)) return false;
    const id = BigInt(e.id);
    return id >= lo && (hi === null || id <= hi) && (before === null || id < before) && (after === null || id > after);
  });
  if (!back.length) return;
  stats.reinjected += back.length;
  const all = page.concat(back.map((e) => ({ ...e.message, embeds: [] })));
  all.sort((a, b) => (BigInt(b.id) > BigInt(a.id) ? 1 : -1));
  return { body: all };
});

// ---- what you see ------------------------------------------------------------------------------------------
const stamp = (ms) => `<t:${Math.round(ms / 1000)}:R>`;
const accessory = phoenix.ui.addMessageAccessory({
  placement: "content",
  render(ctx) {
    noteCtx(ctx);
    const e = byId.get(ctx.messageId ?? ctx.message?.id);
    if (!e) return null;
    const lines = [];
    if (e.status === "deleted") lines.push(`🗑 Deleted ${stamp(e.deletedAt)}`);
    if (e.status === "ghost") lines.push(`👻 Ghost ping: deleted ${stamp(e.deletedAt)}`);
    const shown = Math.max(0, Number(S.editsShown) || 0);
    if (shown) for (const h of e.editHistory.slice(-shown).reverse()) lines.push(`✏ ${trunc(h.content, 300) || "[empty]"}`);
    if (!lines.length) return null;
    const gone = e.status !== "edited";
    return gone ? { text: lines.join("\n"), tint: RED, markup: true } : { text: lines.join("\n"), color: GREY, markup: true };
  },
});

phoenix.ui.addMessageAction({
  label: "Show edit history",
  visible: (ctx) => (byId.get(ctx.messageId ?? ctx.message?.id)?.editHistory.length ?? 0) > 0,
  onPress(ctx) {
    const e = byId.get(ctx.messageId ?? ctx.message?.id);
    if (!e) return;
    const rows = e.editHistory.map((h, i) => `${i + 1}. ${trunc(h.content, 400) || "[empty]"}  ${stamp(Date.parse(h.timestamp))}`);
    ctx.reply(`Edit history (oldest first)\n${rows.join("\n")}\nNow: ${trunc(e.message.content, 400) || "[empty]"}`);
  },
});

phoenix.ui.addMessageAction({
  label: "Remove from message log",
  visible: (ctx) => byId.has(ctx.messageId ?? ctx.message?.id),
  onPress(ctx) {
    const id = ctx.messageId ?? ctx.message?.id;
    const i = log.findIndex((e) => e.id === id);
    if (i < 0) return;
    log.splice(i, 1);
    byId.delete(id);
    save();
    accessory.update?.(id);
  },
});

// ---- /messagelog -----------------------------------------------------------------------------------------
const ICON = { deleted: "🗑", ghost: "👻", edited: "✏" };
function line(e) {
  const m = e.message;
  const where = e.guildId ? `<#${e.channelId}>` : "DM";
  const body = trunc(m.content, 160) || (m.attachments.length ? `[${m.attachments.length} attachment${m.attachments.length > 1 ? "s" : ""}]` : "[no text]");
  const edits = e.editHistory.length ? ` (${e.editHistory.length} edit${e.editHistory.length > 1 ? "s" : ""})` : "";
  return `${ICON[e.status] ?? "•"} ${stamp(e.deletedAt ?? Date.parse(m.timestamp))} ${where} **${who(m.author)}**: ${body}${edits}`;
}

phoenix.commands.register({
  name: "messagelog",
  description: "Show recent logged messages. A number, find <text>, copy (export as JSON), stats, debug or clear",
  options: [{ name: "what", description: "A count, find <text>, copy, stats or clear", type: "string" }],
  execute(args, ctx) {
    const a = String(args ?? "").trim();
    const word = a.split(/\s+/)[0].toLowerCase();
    if (word === "clear") { const n = log.length; log.length = 0; byId.clear(); save(); return void ctx.reply(`Cleared ${n} log entries.`); }
    if (word === "copy") { phoenix.ui.copy(JSON.stringify({ exportedAt: new Date().toISOString(), messages: log }, null, 2)); return void ctx.reply(`Copied ${log.length} log entries to the clipboard as JSON.`); }
    if (word === "debug") {
      const counts = (o) => Object.entries(o).map(([k, v]) => `${k}: ${v}`).join(", ") || "none";
      return void ctx.reply([
        "Message Logger+ debug",
        `events this build has: ${["messageCreate", "messageUpdate", "messageDelete", "messageDeleteBulk"].map((n) => `${n} ${phoenix.gateway[n] && !stats.missing.some((x) => x.startsWith(n)) ? "yes" : "NO"}`).join(", ")}`,
        `me: ${me ? "known" : "unknown"} · open channel: ${openChannel ?? "none yet"}`,
        `messages seen: ${stats.created} new, ${stats.updates} updates · remembered ${stats.remembered}, from Phoenix's cache ${stats.prefilled}${stats.prefillBad ? ` (${stats.prefillBad} unreadable)` : ""}${stats.prefillError ? ` (cache error: ${stats.prefillError})` : ""}`,
        `not remembered because: ${counts(stats.ignored)}`,
        `deletes: ${stats.deleteSeen} seen, ${stats.deleteLogged} logged, not logged because: ${counts(stats.deletePassed)}`,
        `history pages: ${stats.history}, deleted messages put back in them: ${stats.reinjected} · cache ${cache.size} · log ${log.length} (${log.filter((e) => !e.guildId).length} DM) · ${dirty ? "saving soon" : "saved"}`,
      ].join("\n"));
    }
    if (word === "stats") {
      const c = { deleted: 0, ghost: 0, edited: 0 };
      for (const e of log) c[e.status]++;
      return void ctx.reply(`Log: ${c.deleted} deleted, ${c.ghost} ghost pings, ${c.edited} edited. ${cache.size} messages remembered, ${dirty ? "saving soon" : "saved"}.`);
    }
    let rows = log;
    if (word === "find") {
      const needle = a.slice(4).trim().toLowerCase();
      if (!needle) return void ctx.reply("Usage: /messagelog find <text>");
      rows = log.filter((e) => [e.message.content, who(e.message.author), ...e.editHistory.map((h) => h.content)].some((s) => String(s).toLowerCase().includes(needle)));
    } else rows = log.slice(-Math.min(Math.max(parseInt(a, 10) || 10, 1), 40));
    if (!rows.length) return void ctx.reply("Nothing logged yet.");
    ctx.reply(rows.slice(-40).reverse().map(line).join("\n"));
  },
});
