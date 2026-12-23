// @description Adds "Repeat" to the message menu: sends the same text again in this channel (port of Equicord's RepeatMessages)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions discord

phoenix.ui.addMessageAction({
  label: "Repeat",
  visible: (ctx) => !!(ctx.message?.content || ctx.message?.sticker_items?.length),
  async onPress(ctx) {
    const m = ctx.message, body = { content: m.content ?? "" };
    if (m.sticker_items?.length) body.sticker_ids = m.sticker_items.map((s) => s.id);
    // A reply is repeated as a reply to the same message, without pinging its author again.
    if (m.type === 19 && m.message_reference?.message_id) { body.message_reference = { channel_id: ctx.channelId, message_id: m.message_reference.message_id }; body.allowed_mentions = { parse: ["users", "roles", "everyone"], replied_user: false }; }
    const res = await phoenix.discord.post(`/channels/${ctx.channelId}/messages`, body);
    if (!res.ok) phoenix.ui.toast(`Couldn't repeat the message (HTTP ${res.status})`);
  },
});
