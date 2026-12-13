// @description Adds a signature line to the end of every message you send, toggled with /signature (port of Equicord's Signature)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions messages

const settings = phoenix.settings.define({
  enabled: { type: "switch", title: "Add the signature", default: true },
  name: { type: "text", title: "Signature", default: "a chronic discord user" },
  header: { type: "text", title: "Prefix", description: "Put before the signature, such as > for a quote", default: ">" },
});

phoenix.messages.onSend((text) => {
  if (!settings.enabled || !text.trim() || !settings.name) return;
  const prefix = settings.header ? `${settings.header} ` : "";
  const out = `${text}\n${prefix}${settings.name}`;
  // Discord refuses more than 2000 characters; leave long messages alone instead of failing them.
  return out.length <= 2000 ? out : undefined;
});

phoenix.commands.register({
  name: "signature",
  description: "Turn your message signature on or off",
  options: [{ name: "value", description: "on or off (leave empty to toggle)", type: "text" }],
  execute(args, ctx) {
    const v = args.trim().toLowerCase();
    settings.enabled = v === "on" ? true : v === "off" ? false : !settings.enabled;
    ctx.reply(settings.enabled ? "Signature enabled." : "Signature disabled.");
  },
});
