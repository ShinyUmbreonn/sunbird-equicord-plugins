// @description Adds "Who reacted" to the message menu, listing the people behind each reaction (port of Equicord's WhoReacted)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions discord

const name = (u) => u.global_name || u.username || u.id;

phoenix.ui.addMessageAction({
  label: "Who reacted",
  visible: (ctx) => (ctx.message?.reactions?.length ?? 0) > 0,
  async onPress(ctx) {
    const m = ctx.message, channel = m.channel_id ?? ctx.channelId;
    const load = async (r) => {
      const e = r.emoji, key = encodeURIComponent(e.id ? `${e.name}:${e.id}` : e.name), title = e.id ? `:${e.name}:` : e.name;
      try {
        const users = [];
        for (const type of r.count_details?.burst ? [0, 1] : [0]) {
          const res = await phoenix.discord.get(`/channels/${channel}/messages/${m.id}/reactions/${key}?limit=100&type=${type}`);
          if (!res.ok) return { type: "text", title, text: `Couldn't load them (HTTP ${res.status})` };
          users.push(...res.json());
        }
        const count = r.count ?? users.length;
        return { type: "text", title: `${title} ${count}`, text: `${users.map(name).join(", ")}${users.length < count ? ` and ${count - users.length} more` : ""}` };
      } catch (err) { return { type: "text", title, text: `Couldn't load them: ${err?.message ?? err}` }; }
    };
    const sections = [];
    for (const r of m.reactions.slice(0, 20)) sections.push(await load(r)); // one after another, as Discord limits these
    phoenix.ui.openPage({ title: "Who reacted", sections });
  },
});
