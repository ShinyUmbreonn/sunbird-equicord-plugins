// @description Adds "Unsuppress embeds" to messages whose link previews were hidden (port of Equicord's UnsuppressEmbeds)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord

const SUPPRESS_EMBEDS = 1 << 2;

phoenix.ui.addMessageAction({
  label: "Unsuppress embeds",
  visible: (ctx) => ((ctx.message?.flags ?? 0) & SUPPRESS_EMBEDS) !== 0,
  async onPress(ctx) {
    const m = ctx.message;
    const channel = m.channel_id ?? ctx.channelId;
    try {
      const res = await phoenix.discord.patch(`/channels/${channel}/messages/${m.id}`, { flags: (m.flags ?? 0) & ~SUPPRESS_EMBEDS });
      if (!res.ok) ctx.reply(res.status === 403 ? "You can only unsuppress your own messages, or any with Manage Messages." : `Couldn't unsuppress the embeds (${res.status}).`);
    } catch (e) {
      ctx.reply(`Couldn't unsuppress the embeds: ${e?.message ?? e}`);
    }
  },
});
