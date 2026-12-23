// @description A custom activity on your profile ("Playing ..."), with your own text, pictures, buttons and timer. Set it up in the plugin's settings; /rpc turns it on and off (port of Vencord's CustomRPC)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway gateway-send discord
// @platform desktop

let edits = 0;
const changed = () => { const n = ++edits; phoenix.sleep(2500).then(() => { if (n === edits) apply(); }); };
const text = (title, description) => ({ type: "text", title, description, default: "", onChange: changed });
const pick = (title, options) => ({ type: "select", title, default: options[0][0], options: options.map(([value, label]) => ({ value, label })), onChange: changed });
const settings = phoenix.settings.define({
  enabled: { type: "switch", title: "Show the activity", default: true, onChange: changed },
  name: text("Name", "The first line, like a game's name. Needed"),
  type: pick("Type", [["0", "Playing"], ["1", "Streaming"], ["2", "Listening to"], ["3", "Watching"], ["5", "Competing in"]]),
  details: text("Details", "The second line"),
  detailsUrl: text("Details link"),
  state: text("State", "The third line"),
  stateUrl: text("State link"),
  streamUrl: text("Stream link", "A Twitch or YouTube link, for Streaming"),
  time: pick("Timer", [["none", "None"], ["now", "Since Discord started"], ["day", "The time of day"], ["custom", "Start and end below"]]),
  start: text("Start", "A Unix timestamp, or a date like 2026-12-24 18:00"),
  end: text("End", "The same"),
  appId: text("Application ID", "From discord.com/developers. Pictures need one"),
  bigImage: text("Large picture", "A link, or the name of one of the application's art assets"),
  bigText: text("Large picture's tooltip"),
  smallImage: text("Small picture", "A link or an asset's name"),
  smallText: text("Small picture's tooltip"),
  button1: text("Button 1"),
  button1Url: text("Button 1 link"),
  button2: text("Button 2"),
  button2Url: text("Button 2 link"),
  partySize: { type: "number", title: "Party size", default: 0, onChange: changed },
  partyMax: { type: "number", title: "Party limit", default: 0, onChange: changed },
  nudge: { type: "switch", title: "Update right away", description: "Discord only sends your activity along with your status, so this switches your status for a second when something changed. Off: it shows the next time your status changes", default: true },
});

const since = Date.now();
let activity = null, revision = 0, frames = 0, nudging = null;
const clean = (s) => String(s ?? "").trim();
const link = (s) => (/^https?:\/\/\S+$/i.test(clean(s)) ? clean(s) : undefined);
function when(s) {
  s = clean(s);
  if (!s) return undefined;
  if (/^\d+$/.test(s)) return Number(s) * (s.length <= 11 ? 1000 : 1);
  const m = /^(\d{4})-(\d\d?)-(\d\d?)(?:[ T](\d\d?):(\d\d))?$/.exec(s);
  return m ? new Date(+m[1], m[2] - 1, +m[3], +(m[4] ?? 0), +(m[5] ?? 0)).getTime() : undefined;
}
const pictures = new Map();
async function picture(app, src) {
  src = clean(src);
  if (!src || src.startsWith("mp:")) return src || undefined;
  if (!app) throw new Error("pictures need an application ID");
  const key = `${app} ${src}`;
  if (pictures.has(key)) return pictures.get(key);
  let id;
  if (link(src)) {
    const res = await phoenix.discord.post(`/applications/${app}/external-assets`, { urls: [src] });
    if (!res.ok) throw new Error(`Discord didn't take the picture ${src} (HTTP ${res.status})`);
    const path = res.json()[0]?.external_asset_path;
    id = path && `mp:${path}`;
  } else {
    const res = await phoenix.discord.get(`/oauth2/applications/${app}/assets`);
    id = res.ok ? res.json().find((a) => a.name === src.toLowerCase() || a.name === src || a.id === src)?.id : undefined;
  }
  if (!id) throw new Error(`there is no picture "${src}"`);
  pictures.set(key, id);
  return id;
}
function timestamps() {
  if (settings.time === "now") return { start: since };
  if (settings.time === "day") { const d = new Date(); return { start: new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() }; }
  const start = when(settings.start), end = when(settings.end);
  return settings.time === "custom" && (start || end) ? { ...(start && { start }), ...(end && { end }) } : undefined;
}
async function build() {
  const name = clean(settings.name), problems = [];
  if (!settings.enabled || !name) return { activity: null, problems };
  const app = /^\d{15,21}$/.test(clean(settings.appId)) ? clean(settings.appId) : undefined;
  const type = Number(settings.type), a = { name: name.slice(0, 128), type, flags: 1 };
  if (app) a.application_id = app;
  // Discord refuses lines of one letter.
  const line = (s) => { s = clean(s).slice(0, 128); return s.length === 1 ? `${s}\u200b` : s || undefined; };
  a.details = line(settings.details); a.state = line(settings.state);
  if (a.details) a.details_url = link(settings.detailsUrl);
  if (a.state) a.state_url = link(settings.stateUrl);
  if (type === 1) { a.url = link(settings.streamUrl); if (!a.url) problems.push("streaming needs a stream link"); }
  a.timestamps = timestamps();
  const assets = {};
  for (const [size, src, tip] of [["large", settings.bigImage, settings.bigText], ["small", settings.smallImage, settings.smallText]]) {
    try { const id = await picture(app, src); if (id) { assets[`${size}_image`] = id; if (line(tip)) assets[`${size}_text`] = line(tip); } } catch (e) { problems.push(e.message); }
  }
  if (assets.large_image || assets.small_image) a.assets = assets;
  const buttons = [[settings.button1, settings.button1Url], [settings.button2, settings.button2Url]].filter(([t, u]) => clean(t) && link(u));
  if (buttons.length) { a.buttons = buttons.map(([t]) => clean(t).slice(0, 32)); a.metadata = { button_urls: buttons.map(([, u]) => link(u)) }; }
  if (settings.partySize > 0 && settings.partyMax > 0) a.party = { id: "custom-rpc", size: [Math.round(settings.partySize), Math.round(settings.partyMax)] };
  for (const k of Object.keys(a)) if (a[k] === undefined) delete a[k];
  return { activity: a, problems };
}

phoenix.gateway.onSend(3, (p) => {
  frames++;
  if (!activity || p.status === "invisible" || p.status === "offline") return;
  return { ...p, activities: [...(p.activities ?? []), activity] };
});

const setStatus = async (status) => { const res = await phoenix.discord.patch("/users/@me/settings", { status }); if (!res.ok) throw new Error(`HTTP ${res.status}`); };
// Phoenix sends its presence when your status changes, and has no call for sending it otherwise.
async function resend() {
  const res = await phoenix.discord.get("/users/@me/settings");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { status } = res.json();
  if (!["online", "idle", "dnd"].includes(status)) return "You're invisible, so nobody sees an activity.";
  await setStatus(status === "idle" ? "online" : "idle");
  // Whatever happens next, your own status has to come back.
  for (let tries = 0; ; tries++) {
    await phoenix.sleep(1200);
    try { await setStatus(status); return null; } catch (e) { if (tries === 4) throw new Error(`your status is still changed, set it back to ${status} yourself (${e.message})`); }
  }
}
const nudge = () => (nudging ??= resend().finally(() => { nudging = null; }));
async function apply(force) {
  const mine = ++revision, before = JSON.stringify(activity), next = await build();
  if (mine !== revision) return null;
  activity = next.activity;
  if (next.problems.length) phoenix.ui.toast(`Custom RPC: ${next.problems.join("; ")}`);
  if (!force && (!settings.nudge || JSON.stringify(activity) === before)) return null;
  try { return await nudge(); } catch (e) { phoenix.log.warn(`CustomRPC: ${e.message}`); phoenix.ui.toast(`Custom RPC: ${e.message}`); return e.message; }
}

// The first presence of a connection goes out with the login, which no plugin sees.
let connections = 0;
async function connected() {
  const mine = ++connections, had = frames;
  if (!activity) activity = (await build().catch(() => ({ activity: null }))).activity;
  await phoenix.sleep(8000);
  if (mine === connections && activity && settings.nudge && frames === had) nudge().catch((e) => phoenix.log.warn(`CustomRPC: ${e.message}`));
}
connected();
if (phoenix.gateway.ready) phoenix.on(phoenix.gateway.ready, () => { connected(); });

phoenix.commands.register({
  name: "rpc",
  description: "Your custom activity",
  subcommands: [
    { name: "on", description: "Show it" },
    { name: "off", description: "Stop showing it" },
    { name: "refresh", description: "Send it to Discord again" },
  ],
  async execute(_args, ctx) {
    const [sub] = ctx.subcommand ?? [];
    if (sub === "on") settings.enabled = true;
    if (sub === "off") settings.enabled = false;
    if (sub !== "off" && !clean(settings.name)) return void ctx.reply("Give the activity a name in the plugin's settings first.");
    const problem = await apply(true);
    ctx.reply(problem ?? (sub === "off" ? "Your custom activity is off." : `Showing **${clean(settings.name)}**.`));
  },
});
