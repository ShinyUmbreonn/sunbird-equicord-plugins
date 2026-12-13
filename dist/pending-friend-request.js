// @description Adds "Cancel Friend Request" to a person's menu when you sent them a request that is still pending (port of Equicord's PendingFriendRequest, desktop)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord
// @platform desktop

const OUTGOING = 4;

phoenix.ui.addMenuAction?.({
  target: "user",
  label: "Cancel Friend Request",
  danger: true,
  async onPress(ctx) {
    const id = ctx.userId ?? ctx.id;
    const list = await phoenix.discord.get("/users/@me/relationships");
    const rel = list.ok ? list.json().find((r) => r.id === id) : null;
    if (!rel || rel.type !== OUTGOING) return phoenix.ui.toast("You have no pending request to them");
    const res = await phoenix.discord.delete(`/users/@me/relationships/${id}`);
    phoenix.ui.toast(res.ok ? "Friend request cancelled" : `Couldn't cancel it (HTTP ${res.status})`);
  },
});
