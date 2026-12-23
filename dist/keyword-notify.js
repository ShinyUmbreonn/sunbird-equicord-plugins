// @description Notifies you when a message contains one of your keywords or patterns, with a button that opens it (port of Equicord's KeywordNotify)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const S = phoenix.settings.define({
  keywords: { type: "text", multiline: true, title: "Keywords", description: "One per line. A plain word matches whole words; write /pattern/i for a regular expression.", default: "", onChange: () => compile() },
  ping: { type: "switch", title: "Count a match as a ping", description: "Highlights the message and adds to the channel's mention badge.", default: true },
  banner: { type: "switch", title: "Show a banner", default: true },
  dms: { type: "switch", title: "Look in DMs too", default: true },
  bots: { type: "switch", title: "Look at bots' messages too", default: false },
  ignored: { type: "text", title: "Ignore (ids)", description: "Server, channel or user ids, separated by commas.", default: "" },
  keep: { type: "number", title: "Matches to keep for /keywords", default: 50 },
});

let rules = [];
function compile() {
  rules = [];
  for (const line of String(S.keywords ?? "").split("\n").map((l) => l.trim()).filter(Boolean)) {
    const m = /^\/(.+)\/([imsu]*)$/.exec(line);
    try { rules.push([line, m ? new RegExp(m[1], m[2]) : new RegExp(`(?<![\\p{L}\\p{N}_])${line.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}_])`, "iu")]); }
    catch (e) { phoenix.log.warn(`KeywordNotify: skipping ${line}: ${e.message}`); }
  }
}
compile();

let me = null;
const refresh = () => phoenix.discord.me().then((u) => { me = u; }).catch(() => {});
refresh();
phoenix.onAccountSwitch?.(refresh);
const myId = () => phoenix.here?.()?.userId ?? me?.id;
const jump = (e) => phoenix.ui.openUrl?.(`discord://-/channels/${e.guild ?? "@me"}/${e.channel}/${e.id}`);

function match(m) {
  if (!m?.content || !m.author || m.author.id === myId() || (m.author.bot && !S.bots) || (!m.guild_id && !S.dms)) return null;
  const skip = String(S.ignored ?? "").split(/[,\s]+/).filter(Boolean);
  if ([m.author.id, m.channel_id, m.guild_id].some((id) => id && skip.includes(id))) return null;
  return rules.find(([, re]) => re.test(m.content))?.[0] ?? null;
}

phoenix.hook(phoenix.gateway.messageCreate, {
  before(m) {
    const word = match(m);
    if (!word) return;
    const e = { id: m.id, channel: m.channel_id, guild: m.guild_id ?? null, word, who: m.member?.nick ?? m.author.global_name ?? m.author.username, text: m.content.slice(0, 300), at: Date.now() };
    phoenix.storage.set("matches", [...(phoenix.storage.get("matches") ?? []), e].slice(-Math.max(1, Number(S.keep) || 50)));
    if (S.banner && phoenix.here?.()?.channelId !== e.channel) {
      phoenix.ui.notify({ title: `${e.who} said "${word}"`, body: e.text.slice(0, 140), durationMs: 8000, onPress: () => jump(e), image: m.author.avatar ? `https://cdn.discordapp.com/avatars/${m.author.id}/${m.author.avatar}.png?size=64` : undefined });
    }
    if (S.ping && me && me.id === myId() && !(m.mentions ?? []).some((u) => u.id === me.id)) { m.mentions = [...(m.mentions ?? []), me]; return m; }
  },
});

phoenix.commands.register({
  name: "keywords",
  description: "The latest messages that matched your keywords",
  subcommands: [{ name: "show", description: "List them" }, { name: "clear", description: "Forget them" }],
  execute(_args, ctx) {
    if (ctx.subcommand?.[0] === "clear") { phoenix.storage.set("matches", []); return void ctx.reply("Cleared."); }
    const all = (phoenix.storage.get("matches") ?? []).slice(-20).reverse();
    if (!all.length) return void ctx.reply(rules.length ? "Nothing has matched yet." : "You have no keywords. Add them in this plugin's settings.");
    phoenix.ui.openPage({ title: "Keyword matches", sections: all.flatMap((e) => [
      { type: "text", title: `${e.who} · ${e.word} · ${new Date(e.at).toLocaleString()}`, text: e.text },
      { type: "buttons", buttons: [{ label: "Open", onPress: () => jump(e) }] },
    ]) });
  },
});
