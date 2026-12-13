// @description A bell button in the message box and /silent that send your next messages with @silent, so they don't notify anyone (port of Equicord's SilentMessageToggle)
// @version 1.0.0
// @author sunbird-equicord-ports

const S = phoenix.settings.define({
  persist: { type: "switch", title: "Stay on after sending", description: "Off turns it back off after one message.", default: false },
});

const BELL = '<svg viewBox="0 0 24 24"><path d="M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6v-5a6 6 0 0 0-5-5.9V4a1 1 0 0 0-2 0v1.1A6 6 0 0 0 6 11v5l-2 2v1h16v-1z"/></svg>';
const ON = 0xff5865f2;
let on = S.persist && phoenix.storage.get("on") === true;
let button = null;

function set(v) {
  on = v;
  if (S.persist) phoenix.storage.set("on", on);
  button?.update?.({ tint: on ? ON : null, label: on ? "Silent messages: on" : "Silent messages: off" });
}

try {
  button = phoenix.ui.addComposerButton?.({ icon: BELL, label: on ? "Silent messages: on" : "Silent messages: off", tint: on ? ON : undefined, onPress: () => set(!on) }) ?? null;
} catch (e) {
  phoenix.log.warn(`SilentMessageToggle: no composer button here (${e?.message ?? e}); use /silent`);
}

phoenix.messages.onSend((text) => {
  if (!on || !text || /^@silent\b/.test(text)) return;
  if (!S.persist) set(false);
  return `@silent ${text}`;
});

phoenix.commands.register({
  name: "silent",
  description: "Turn silent sending on or off",
  options: [{ name: "state", description: "on or off; nothing toggles", type: "string" }],
  execute(args, ctx) {
    const a = String(args ?? "").trim().toLowerCase();
    set(a === "on" ? true : a === "off" ? false : !on);
    ctx.reply(on ? "Silent messages on: yours won't notify anyone." : "Silent messages off.");
  },
});
phoenix.onUnload(() => button?.());
