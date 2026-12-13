// @description Adds "Duplicate Category" to a category's menu: creates a new category with the same permission overwrites (port of Equicord's DuplicateCategory, desktop)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord
// @platform desktop

const CATEGORY = 4;

phoenix.ui.addMenuAction?.({
  target: "channel",
  label: "Duplicate Category",
  async onPress(ctx) {
    const channelId = ctx.channelId ?? ctx.id;
    const res = await phoenix.discord.get(`/channels/${channelId}`);
    const source = res.ok ? res.json() : null;
    if (!source || source.type !== CATEGORY) return phoenix.ui.toast("That isn't a category");

    const pick = await phoenix.ui.choose({
      title: "Duplicate category",
      message: `Create "Copy of ${source.name}" with the same permissions? Channels inside are not copied.`,
      options: ["Create", "Cancel"],
    });
    if (pick !== 0) return;

    const made = await phoenix.discord.post(`/guilds/${source.guild_id}/channels`, {
      name: `Copy of ${source.name}`.slice(0, 100),
      type: CATEGORY,
      permission_overwrites: (source.permission_overwrites ?? []).map((o) => ({
        id: o.id,
        type: o.type,
        allow: String(o.allow),
        deny: String(o.deny),
      })),
    });
    phoenix.ui.toast(made.ok ? "Category created" : `Couldn't create it (HTTP ${made.status})`);
  },
});
