// @description Reverses every message you send, toggled with /reverse or in the plugin's settings (port of Equicord's TalkInReverse)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions messages

const settings = phoenix.settings.define({
  enabled: { type: "switch", title: "Reverse my messages", default: false },
});

// Reverse by code point so emoji and astral characters survive.
const reverse = (text) => Array.from(text).reverse().join("");

phoenix.messages.onSend((text) => {
  if (!settings.enabled || !text) return;
  return reverse(text);
});

phoenix.commands.register({
  name: "reverse",
  description: "Turn reversing of your messages on or off",
  options: [{ name: "value", description: "on or off (leave empty to toggle)", type: "text" }],
  execute(args) {
    const v = args.trim().toLowerCase();
    settings.enabled = v === "on" ? true : v === "off" ? false : !settings.enabled;
    return;
  },
});
