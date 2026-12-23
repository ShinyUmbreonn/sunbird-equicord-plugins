// @description Type +:emoji: to react to the last message, ++:emoji: to react to the one before it, +++:emoji: to the one before that, and so on (port of Equicord's BetterPlusReacts)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions messages discord

const EMOJI = String.raw`<a?:(\w+):(\d+)>|(\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic})*️?)`;
const RE = new RegExp(String.raw`^(\++)\s*(?:${EMOJI}|:\w+:)\s*$`, "u");


phoenix.messages.onSend((text, ctx) => {
  const m = RE.exec(text.trim());
  if (!m || !ctx.channelId) return;
  const [, pluses, name, id, unicode] = m;
  // A bare :name: is not resolvable here: the emoji picker inserts the <:name:id> form.
  if (!id && !unicode) {
    if (pluses.length > 1) {
      ctx.reply("Pick the emoji from the emoji picker so it has an id, then add the plusses.");
      return false;
    }
    return; // a single +:name: is Discord's own feature
  }
  const emoji = id ? encodeURIComponent(`${name}:${id}`) : encodeURIComponent(unicode);
  const depth = pluses.length;
  const channel = ctx.channelId;

  // An error here has nowhere else to go, so it is told to the user.
  (async () => {
    const list = await phoenix.discord.get(`/channels/${channel}/messages?limit=${depth}`);
    const msgs = list.ok ? list.json() : [];
    const target = msgs[depth - 1];
    if (!target) return ctx.reply("Couldn't find that message to react to.");
    const res = await phoenix.discord.put(`/channels/${channel}/messages/${target.id}/reactions/${emoji}/@me`);
    if (!res.ok) ctx.reply(`Reaction failed (HTTP ${res.status}).`);
  })().catch((e) => ctx.reply(`Reaction failed: ${e?.message ?? e}`));
  return false;
});
