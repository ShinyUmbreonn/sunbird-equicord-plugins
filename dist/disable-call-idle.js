// @description Stops Discord kicking you from a DM call after 3 minutes alone and moving you to the AFK channel (port of Equicord's DisableCallIdle)
// @version 1.0.0
// @author sunbird-equicord-ports

const S = phoenix.settings.define({
  dmCall: { type: "switch", title: "Stay in a DM call when alone", default: true, onChange: () => apply() },
  guildAfk: { type: "switch", title: "Don't move me to the AFK voice channel", default: true, onChange: () => apply() },
});

let removers = [];
function apply() {
  for (const r of removers.splice(0)) r();
  if (!phoenix.ui.disableCallIdle) return phoenix.log.warn("DisableCallIdle: this Phoenix build can't turn off the idle timers");
  if (S.dmCall) removers.push(phoenix.ui.disableCallIdle("dmCall"));
  if (S.guildAfk) removers.push(phoenix.ui.disableCallIdle("guildAfk"));
}
apply();
phoenix.onUnload(() => { for (const r of removers.splice(0)) r(); });
