// @description Adds "Repeat" to the message menu: sends the same text again in this channel (port of Equicord's RepeatMessages)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord

phoenix.ui.addMessageAction({
  label: "Repeat",
  visible: (ctx) => !!ctx.message?.content,
  async onPress(ctx) {
    const res = await phoenix.discord.post(`/channels/${ctx.channelId}/messages`, { content: ctx.message.content });
    if (!res.ok) phoenix.ui.toast(`Couldn't repeat the message (HTTP ${res.status})`);
  },
});
