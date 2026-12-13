// @description Hides Phoenix's gift button, call buttons and the Nitro, Shop and Quests rows, plus any view you name (port of Equicord's HideChatButtons)
// @version 1.0.0
// @author sunbird-equicord-ports

const redo = () => apply();
const S = phoenix.settings.define({
  gift: { type: "switch", title: "Gift button in the message box", default: true, onChange: redo },
  call: { type: "switch", title: "Call buttons in a DM", default: false, onChange: redo },
  nitro: { type: "switch", title: "Nitro row in the DM list", default: true, onChange: redo },
  shop: { type: "switch", title: "Shop row in the DM list", default: true, onChange: redo },
  quests: { type: "switch", title: "Quests row in the DM list", default: true, onChange: redo },
  extra: { type: "text", title: "Other views to hide", description: "Accessibility ids, comma separated, such as \"Record Voice Message\" on phones.", default: "", onChange: redo },
});

let removers = [];
function apply() {
  for (const r of removers.splice(0)) r();
  const ids = [];
  if (S.gift) ids.push("composer.gift");
  if (S.call) ids.push("dm.call");
  if (S.nitro) ids.push("dm.nitro");
  if (S.shop) ids.push("dm.shop");
  if (S.quests) ids.push("dm.quests");
  for (const id of String(S.extra || "").split(",")) if (id.trim()) ids.push(id.trim());
  for (const id of ids) {
    try { removers.push(phoenix.ui.hide(id)); } catch (e) { phoenix.log.warn(`HideChatButtons: couldn't hide ${id}: ${e?.message ?? e}`); }
  }
}
apply();
phoenix.onUnload(() => { for (const r of removers.splice(0)) r(); });
