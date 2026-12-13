// @description Type s/old/new/ to edit your last message, with regex flags (g, i, m, s...) and r to flip regex mode; an empty result deletes it (port of Equicord's SedEnhanced)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord messages

const S = phoenix.settings.define({
  regexByDefault: { type: "switch", title: "Regex by default", description: "Flips the r flag: r then means plain text, and leaving it out means regex.", default: false },
});

const sedRegex = /^s(?<sep>[/|$#@!])(?<match>(?!\1)(?:(?![^\\]\1).)*.|)\1(?<replace>(?!\1)(?:(?![^\\]\1).)*.|)\1?(?<modes>[rgmisudyv]*)$/;

async function edit(g, ctx) {
  const channel = ctx.channelId;
  try {
    let { match: pattern, replace, modes } = g;
    const flags = modes.split("");
    const isRegex = flags.includes("r") !== S.regexByDefault;
    if (!isRegex) {
      const unescape = /\\([*?+/])/g;
      pattern = pattern.replace(unescape, (_, x) => x);
      replace = replace.replace(unescape, (_, x) => x);
    }
    let find = pattern;
    if (isRegex) {
      try { find = new RegExp(pattern, flags.filter((f) => "gmisudyv".includes(f)).join("")); } catch (e) { return void ctx.reply(`sed: bad pattern (${e.message})`); }
    }
    const me = await phoenix.discord.me();
    const res = await phoenix.discord.get(`/channels/${channel}/messages?limit=50`);
    if (!res.ok) return void ctx.reply(`sed: couldn't read the channel (${res.status})`);
    const target = (await res.json()).find((m) => m.author?.id === me?.id && (m.type === 0 || m.type === 19));
    if (!target) return void ctx.reply("sed: none of your recent messages is in this channel.");
    const next = flags.includes("g") ? target.content.replaceAll(find, replace) : target.content.replace(find, replace);
    if (!next.trim() && !(target.attachments?.length)) {
      const r = await phoenix.discord.delete(`/channels/${channel}/messages/${target.id}`);
      if (!r.ok) ctx.reply(`sed: couldn't delete it (${r.status})`);
    } else if (next !== target.content) {
      const r = await phoenix.discord.patch(`/channels/${channel}/messages/${target.id}`, { content: next });
      if (!r.ok) ctx.reply(`sed: couldn't edit it (${r.status})`);
    }
  } catch (e) {
    ctx.reply(`sed: ${e?.message ?? e}`);
  }
}

phoenix.messages.onSend((text, ctx) => {
  const g = typeof text === "string" ? sedRegex.exec(text)?.groups : null;
  if (!g || g.match == null || !ctx?.channelId) return;
  edit(g, ctx);
  return false;
});
