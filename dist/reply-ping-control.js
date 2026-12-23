// @description Decides whether replies to your messages ping you: never by default, always, or per person with allow and block lists (port of Equicord's ReplyPingControl)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const S = phoenix.settings.define({
  always: { type: "switch", title: "Always get pinged on replies", default: false },
  allow: { type: "text", title: "Always ping me for replies from", description: "User IDs, separated by commas. The Reply Pings entry in a person's menu does the same.", default: "" },
  block: { type: "text", title: "Never ping me for replies from", description: "User IDs, separated by commas", default: "" },
});
const has = (s, id) => String(s ?? "").split(/[,\s]+/).includes(id);

let me = null;
const refresh = () => phoenix.discord.me().then((u) => { me = u; }).catch(() => {});
refresh();
phoenix.onAccountSwitch?.(refresh);

const picked = () => phoenix.storage.get("people") ?? {}; // user id -> "allow" | "block"
const choice = (id) => picked()[id] ?? (has(S.block, id) ? "block" : has(S.allow, id) ? "allow" : null);
const pick = (what) => (ctx) => {
  const all = picked(), id = ctx.userId ?? ctx.id;
  if (what) all[id] = what; else delete all[id];
  phoenix.storage.set("people", all);
};
phoenix.ui.addMenuAction?.({
  target: "user", label: "Reply Pings", visible: (ctx) => (ctx.userId ?? ctx.id) !== ctx.currentUserId,
  children: [{ label: "Always", onPress: pick("allow") }, { label: "Never", onPress: pick("block") }, { label: "Default", onPress: pick(null) }],
  relabel: (ctx) => { const now = choice(ctx.userId ?? ctx.id); return [["Always", "allow"], ["Never", "block"], ["Default", null]].map(([l, v]) => (v === now ? `✓ ${l}` : l)); },
});

phoenix.hook(phoenix.gateway.messageCreate, {
  before(m) {
    if (!me || !m.author || m.author.id === me.id || m.referenced_message?.author?.id !== me.id) return;
    const mentions = Array.isArray(m.mentions) ? m.mentions : [];
    const without = mentions.filter((u) => u.id !== me.id), now = choice(m.author.id);
    // Written out as <@you>, it is a ping of its own, whatever the reply says.
    const written = new RegExp(`<@!?${me.id}>`).test(m.content ?? "");
    m.mentions = now !== "block" && (S.always || now === "allow" || written) ? [...without, mentions.find((u) => u.id === me.id) ?? me] : without;
    return m;
  },
});
