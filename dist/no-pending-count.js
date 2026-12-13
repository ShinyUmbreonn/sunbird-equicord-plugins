// @description Hides the friend request and message request counts (port of Equicord's NoPendingCount)
// @version 1.0.0
// @author sunbird-equicord-ports

const S = phoenix.settings.define({
  friendRequests: { type: "switch", title: "Hide the friend request count", default: true, onChange: () => apply() },
  messageRequests: { type: "switch", title: "Hide the message request count", default: false, onChange: () => apply() },
});

let removers = [];
function apply() {
  for (const r of removers.splice(0)) r();
  if (!phoenix.ui.hideCount) return phoenix.log.warn("NoPendingCount: this Phoenix build can't hide request counts");
  if (S.friendRequests) removers.push(phoenix.ui.hideCount("friendRequests"));
  if (S.messageRequests) removers.push(phoenix.ui.hideCount("messageRequests"));
}
apply();
phoenix.onUnload(() => { for (const r of removers.splice(0)) r(); });
