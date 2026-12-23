// @description Writes a message now and sends it later: /schedule add, list and cancel. Discord has to be open at that time (port of Equicord's ScheduledMessages)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord

const UNIT = { s: 1, m: 60, h: 3600, d: 86400, w: 604800 };
const LATE = 5 * 60000; // Discord wasn't open: after this long it asks instead of sending

const all = () => phoenix.storage.get("messages") ?? [];
const save = (l) => phoenix.storage.set("messages", l.sort((a, b) => a.at - b.at));
const stamp = (at, f = "f") => `<t:${Math.round(at / 1000)}:${f}>`;

// "10m", "2h30m", "18:30", "6:30pm" or "tomorrow 9:00". Epoch ms, or null.
function parse(when, now = Date.now()) {
  const q = when.trim().toLowerCase().replace(/^in\s+/, "");
  if (/^(?:\d+(?:\.\d+)?\s*[smhdw]\s*)+$/.test(q)) {
    let s = 0;
    for (const [, n, u] of q.matchAll(/(\d+(?:\.\d+)?)\s*([smhdw])/g)) s += Number(n) * UNIT[u];
    return s > 0 ? now + s * 1000 : null;
  }
  const m = /^(tomorrow\s+)?(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/.exec(q);
  if (!m || (!m[3] && !m[4])) return null;
  let h = Number(m[2]); const min = Number(m[3] ?? 0);
  if (min > 59 || (m[4] ? h < 1 || h > 12 : h > 23)) return null;
  if (m[4]) h = (h % 12) + (m[4] === "pm" ? 12 : 0);
  const d = new Date(now);
  d.setHours(h, min, 0, 0);
  if (m[1] || d.getTime() <= now) d.setDate(d.getDate() + 1);
  return d.getTime();
}

async function send(e) {
  try {
    const res = await phoenix.discord.post(`/channels/${e.channel}/messages`, { content: e.text });
    if (res.ok) return phoenix.ui.toast("Scheduled message sent");
    phoenix.ui.notify({ title: "A scheduled message wasn't sent", body: `HTTP ${res.status}: ${e.text.slice(0, 120)}`, durationMs: 0 });
  } catch (err) {
    phoenix.ui.notify({ title: "A scheduled message wasn't sent", body: `${err?.message ?? err}: ${e.text.slice(0, 100)}`, durationMs: 0, onPress: () => send(e) });
  }
}

let alive = true;
phoenix.onUnload(() => { alive = false; });
function tick() {
  const now = Date.now(), due = all().filter((e) => e.at <= now && !e.missed);
  if (!due.length) return;
  // Taken off the list before it is sent, so nothing can send it twice.
  save(all().flatMap((e) => (e.at > now || e.missed ? [e] : now - e.at > LATE ? [{ ...e, missed: true }] : [])));
  for (const e of due) {
    if (now - e.at <= LATE) send(e);
    else phoenix.ui.notify({ title: "Discord was closed when a message was due", body: `Open sends it now: ${e.text.slice(0, 120)}`, durationMs: 0, onPress: () => { if (all().some((x) => x.id === e.id)) { save(all().filter((x) => x.id !== e.id)); send(e); } } });
  }
}
(async () => { await phoenix.sleep(8000); while (alive) { tick(); const next = all().find((e) => !e.missed); await phoenix.sleep(Math.min(15000, Math.max(500, (next?.at ?? Infinity) - Date.now()))); } })();

phoenix.commands.register({
  name: "schedule",
  description: "Send a message later",
  subcommands: [
    { name: "add", description: "Send a message in this channel later", options: [
      { name: "when", description: "10m, 2h30m, 18:30, 6:30pm or tomorrow 9:00", type: "text", required: true },
      { name: "message", description: "What to send", type: "text", required: true, maxLength: 2000 },
    ] },
    { name: "list", description: "What is waiting to be sent" },
    { name: "cancel", description: "Take one back", options: [{ name: "message", description: "Which one", type: "text", required: true,
      autocomplete: (typed) => all().filter((e) => e.text.toLowerCase().includes(typed.toLowerCase())).map((e) => ({ name: `${new Date(e.at).toLocaleString()}: ${e.text}`.slice(0, 100), value: e.id })) }] },
  ],
  execute(_args, ctx) {
    const [sub] = ctx.subcommand ?? [], o = ctx.options ?? {};
    if (sub === "add") {
      const at = parse(String(o.when));
      if (at === null) return void ctx.reply("I couldn't read that time. Try `10m`, `2h30m`, `18:30`, `6:30pm` or `tomorrow 9:00`.");
      const channel = ctx.channelId ?? phoenix.here?.()?.channelId;
      if (!channel) return void ctx.reply("Open a channel first.");
      save([...all(), { id: `${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`, at, channel, text: String(o.message) }]);
      return void ctx.reply(`Will be sent ${stamp(at, "R")} (${stamp(at)}), if Discord is open then.`);
    }
    if (sub === "cancel") {
      const e = all().find((x) => x.id === o.message);
      if (!e) return void ctx.reply("No scheduled message matches. Pick one from the list while typing.");
      save(all().filter((x) => x !== e && x.id !== e.id));
      return void ctx.reply("Cancelled.");
    }
    const l = all();
    ctx.reply(l.length ? l.map((e) => `${stamp(e.at)}${e.missed ? " (missed)" : ""} in <#${e.channel}>: ${e.text.slice(0, 100)}`).join("\n") : "Nothing is scheduled.");
  },
});
