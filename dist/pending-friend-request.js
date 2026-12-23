// @description Adds "Cancel Friend Request" to a person's menu when you sent them a request that is still pending (port of Equicord's PendingFriendRequest, desktop)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions gateway discord
// @platform desktop

const OUTGOING = 4;
const sent = new Set(); // people with a request of yours waiting
const refresh = async () => { sent.clear(); for (const r of await phoenix.stores.sql(`SELECT k FROM relationships WHERE json_extract(CAST(v AS TEXT), '$.type') = ${OUTGOING}`)) sent.add(r.k); };
refresh().catch(() => {});
phoenix.onAccountSwitch?.(() => refresh().catch(() => {}));
const on = (name, fn) => { const sig = phoenix.gateway[name]; if (sig) phoenix.on(sig, (r) => { if (r) fn(r.user_id ?? r.id, r.type); }); };
on("relationshipAdd", (id, type) => (type === OUTGOING ? sent.add(id) : sent.delete(id)));
on("relationshipRemove", (id) => sent.delete(id));

phoenix.ui.addMenuAction?.({
  target: "user",
  label: "Cancel Friend Request",
  danger: true,
  visible: (ctx) => sent.has(ctx.userId ?? ctx.id),
  async onPress(ctx) {
    const res = await phoenix.discord.delete(`/users/@me/relationships/${ctx.userId ?? ctx.id}`);
    phoenix.ui.toast(res.ok ? "Friend request cancelled" : `Couldn't cancel it (HTTP ${res.status})`);
  },
});
