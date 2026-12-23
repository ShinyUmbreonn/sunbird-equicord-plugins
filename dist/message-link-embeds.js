// @description Shows a preview under messages that link to another Discord message (port of Equicord's MessageLinkEmbeds)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord

const S = phoenix.settings.define({
  max: { type: "slider", title: "Previews per message", min: 1, max: 5, step: 1, default: 2, onChange: () => row.update?.() },
  length: { type: "number", title: "Longest preview (characters)", default: 300, onChange: () => row.update?.() },
});
const LINK = /(?<!<)https?:\/\/(?:canary\.|ptb\.)?discord(?:app)?\.com\/channels\/(\d+|@me)\/(\d+)\/(\d+)(?!>)/g;

const found = new Map(); // message id -> message, null when it can't be read, or the request on its way
let queue = Promise.resolve();
// One at a time: a channel full of links must not become a burst of requests.
function read(channel, id) {
  if (!found.has(id)) {
    const p = queue.then(async () => {
      const res = await phoenix.discord.get(`/channels/${channel}/messages?limit=1&around=${id}`);
      const m = res.ok ? res.json().find?.((x) => x.id === id) ?? null : null;
      found.set(id, m);
      if (found.size > 300) found.delete(found.keys().next().value);
      return m;
    }).catch(() => { found.delete(id); return null; });
    queue = p.then(() => phoenix.sleep(400));
    found.set(id, p);
  }
  return found.get(id);
}

function describe(m) {
  const limit = Math.max(20, Number(S.length) || 300);
  let text = m.content || m.embeds?.[0]?.title || m.embeds?.[0]?.description || "";
  if (text.length > limit) text = `${text.slice(0, limit)}…`;
  // a cut-off or stray code block would swallow whatever comes after it
  if ((text.match(/```/g)?.length ?? 0) % 2) text += "\n```";
  const extra = [m.attachments?.length && `${m.attachments.length} attachment${m.attachments.length > 1 ? "s" : ""}`, m.sticker_items?.length && "a sticker", !m.content && m.embeds?.length && "an embed"].filter(Boolean).join(", ");
  const when = Math.round(new Date(m.timestamp).getTime() / 1000);
  return [`**${m.author.global_name ?? m.author.username}** in <#${m.channel_id}> · <t:${when}:R>`, text, extra && `*${extra}*`].filter(Boolean).join("\n").split("\n").map((l) => `> ${l}`).join("\n");
}

const row = phoenix.ui.addMessageAccessory({
  placement: "content",
  async render(ctx) {
    const links = [...new Map([...(ctx.message?.content ?? "").matchAll(LINK)].map((m) => [m[3], m])).values()].slice(0, S.max);
    if (!links.length) return null;
    const shown = (await Promise.all(links.map((l) => read(l[2], l[3])))).filter(Boolean).map(describe);
    return shown.length ? { text: shown.join("\n"), markup: true } : null;
  },
});
