// @description Collapses the channel list down to the server rail with Ctrl+Alt+B or /collapse (port of Equicord's CollapsibleUI)
// @version 1.1.0
// @author sunbird-equicord-ports

const S = phoenix.settings.define({
  startCollapsed: { type: "switch", title: "Start collapsed", default: false },
  button: { type: "switch", title: "Button in the channel header", default: true, onChange: () => mount() },
});

let off = null;
function toggle(want) {
  if (!phoenix.ui.collapseChannels) return false;
  const on = want ?? !off;
  if (on && !off) off = phoenix.ui.collapseChannels();
  else if (!on && off) { off(); off = null; }
  return !!off;
}
if (!phoenix.ui.collapseChannels) phoenix.log.warn("CollapsibleUI: this Phoenix build has no collapsible sidebar");
else if (S.startCollapsed) toggle(true);

let button = null;
function mount() {
  button?.(); button = null;
  if (S.button && phoenix.ui.collapseChannels) try { button = phoenix.ui.addHeaderButton({ icon: "res://ic_mana_panel_open", label: "Channel list (Ctrl+Alt+B)", onPress: () => toggle() }); } catch (e) { phoenix.log.debug(`CollapsibleUI: ${e?.message ?? e}`); }
}
mount();
phoenix.ui.addShortcut?.({ key: "b", ctrl: true, alt: true, run: () => toggle() });
phoenix.commands.register({
  name: "collapse",
  description: "Collapse or expand the channel list",
  execute(_args, ctx) {
    if (!phoenix.ui.collapseChannels) return void ctx.reply("This Phoenix build has no collapsible sidebar.");
    ctx.reply(toggle() ? "Channel list collapsed." : "Channel list expanded.");
  },
});
phoenix.onUnload(() => toggle(false));
