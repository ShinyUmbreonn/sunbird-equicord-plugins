// @description Adds a signature line to the end of every message you send, toggled with /signature (port of Equicord's Signature)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions messages

const S = phoenix.settings.define({
  enabled: { type: "switch", title: "Add the signature", default: true, onChange: () => draw() },
  name: { type: "text", title: "Signature", default: "a chronic discord user" },
  header: { type: "text", title: "Prefix", description: "Put before the signature, such as > for a quote", default: ">" },
  button: { type: "switch", title: "Button in the message box", default: true, onChange: () => mount() },
});

const PEN = '<svg viewBox="0 0 24 24"><path d="M3 17.3V21h3.7l11-11L14 6.3l-11 11ZM20.7 7a1 1 0 0 0 0-1.4l-2.3-2.3a1 1 0 0 0-1.4 0L15.2 5.1l3.700 3.700L20.7 7Z"/></svg>';
let button = null;
const look = () => ({ label: S.enabled ? "Signature: on" : "Signature: off", tint: S.enabled ? 0xff5865f2 : null });
const draw = () => button?.update?.(look());
const set = (on) => { S.enabled = on; draw(); };
function mount() {
  button?.(); button = null;
  if (!S.button) return;
  try { const { label, tint } = look(); button = phoenix.ui.addComposerButton({ icon: PEN, label, tint: tint ?? undefined, onPress: () => set(!S.enabled) }); } catch (e) { phoenix.log.debug(`Signature: ${e?.message ?? e}`); }
}
mount();

phoenix.messages.onSend((text) => {
  if (!S.enabled || !text.trim() || !S.name) return;
  const out = `${text}\n${S.header ? `${S.header} ` : ""}${S.name}`;
  // Discord refuses more than 2000 characters; leave long messages alone instead of failing them.
  return out.length <= 2000 ? out : undefined;
});

phoenix.commands.register({
  name: "signature",
  description: "Turn your message signature on or off",
  options: [{ name: "on", description: "Leave it out to switch", type: "boolean" }],
  execute(_args, ctx) { set(ctx.options?.on ?? !S.enabled); ctx.reply(S.enabled ? "Signature enabled." : "Signature disabled."); },
});
