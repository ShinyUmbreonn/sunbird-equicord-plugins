// @description Reverses every message you send, toggled with /reverse or in the plugin's settings (port of Equicord's TalkInReverse)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions messages

const S = phoenix.settings.define({
  enabled: { type: "switch", title: "Reverse my messages", default: false, onChange: () => draw() },
});
const ARROW = '<svg viewBox="0 0 24 24"><path d="M10 5 3 12l7 7v-4h11V9H10V5Z"/></svg>';
let button = null;
const look = () => ({ label: S.enabled ? "Reversed messages: on" : "Reversed messages: off", tint: S.enabled ? 0xff5865f2 : null });
const draw = () => button?.update?.(look());
const set = (on) => { S.enabled = on; draw(); };
try { const { label, tint } = look(); button = phoenix.ui.addComposerButton({ icon: ARROW, label, tint: tint ?? undefined, onPress: () => set(!S.enabled) }); } catch (e) { phoenix.log.debug(`TalkInReverse: ${e?.message ?? e}`); }

// By code point so emoji survive; mentions, custom emoji and links are kept whole or they'd stop working.
const reverse = (text) => text.split(/(<(?:@[!&]?|#|a?:\w+:|t:)\d+(?::\w)?>|https?:\/\/\S+)/).map((part, i) => (i % 2 ? part : Array.from(part).reverse().join(""))).reverse().join("");
phoenix.messages.onSend((text) => (S.enabled && text ? reverse(text) : undefined));

phoenix.commands.register({
  name: "reverse",
  description: "Turn reversing of your messages on or off",
  options: [{ name: "on", description: "Leave it out to switch", type: "boolean" }],
  execute(_args, ctx) { set(ctx.options?.on ?? !S.enabled); ctx.reply(S.enabled ? "Your messages are reversed." : "Your messages are normal again."); },
});
