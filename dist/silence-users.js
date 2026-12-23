// @description Silences @mention pings from chosen people while their normal messages stay visible (port of Equicord's SilenceUsers)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions gateway

const S = phoenix.settings.define({
  users: { type: "text", title: "Silenced user IDs", description: "Separated by commas. People can also be silenced from their right-click menu.", default: "" },
});
const typed = () => String(S.users ?? "").split(/[,\s]+/).filter(Boolean);
const added = () => phoenix.storage.get("users") ?? [];
const muted = (id) => typed().includes(id) || added().includes(id);

const idOf = (ctx) => ctx.userId ?? ctx.id;
phoenix.ui.addMenuAction?.({ target: "user", label: "Silence Pings", visible: (ctx) => idOf(ctx) !== ctx.currentUserId && !muted(idOf(ctx)), onPress(ctx) { phoenix.storage.set("users", [...added(), idOf(ctx)]); phoenix.ui.toast("Their messages won't ping you"); } });
phoenix.ui.addMenuAction?.({ target: "user", label: "Allow Pings", visible: (ctx) => muted(idOf(ctx)), onPress(ctx) {
  phoenix.storage.set("users", added().filter((x) => x !== idOf(ctx)));
  phoenix.ui.toast(typed().includes(idOf(ctx)) ? "They are listed in this plugin's settings; remove the id there" : "Their messages can ping you again");
} });

function strip(m) {
  if (!m?.author || !muted(String(m.author.id))) return;
  m.mention_everyone = false;
  m.mention_roles = [];
  m.mentions = [];
  return m;
}
for (const sig of [phoenix.gateway.messageCreate, phoenix.gateway.messageUpdate]) phoenix.hook(sig, { before: strip });
