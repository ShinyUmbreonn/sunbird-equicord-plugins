// @description Adds "Who reacted" to the message menu, listing the people behind each reaction (port of Equicord's WhoReacted)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord

const name = (u) => u.global_name || u.username || u.id;

phoenix.ui.addMessageAction({
  label: "Who reacted",
  visible: (ctx) => (ctx.message?.reactions?.length ?? 0) > 0,
  async onPress(ctx) {
    const m = ctx.message;
    const channel = m.channel_id ?? ctx.channelId;
    const lines = [];
    for (const r of m.reactions.slice(0, 12)) {
      const e = r.emoji ?? {};
      const key = encodeURIComponent(e.id ? `${e.name}:${e.id}` : e.name);
      const label = e.id ? `<${e.animated ? "a" : ""}:${e.name}:${e.id}>` : e.name;
      try {
        const res = await phoenix.discord.get(`/channels/${channel}/messages/${m.id}/reactions/${key}?limit=100`);
        if (!res.ok) { lines.push(`${label} (couldn't load: ${res.status})`); continue; }
        const users = await res.json();
        const count = r.count ?? users.length;
        lines.push(`${label} ${count}: ${users.map(name).join(", ")}${users.length < count ? ` and ${count - users.length} more` : ""}`);
      } catch (err) {
        lines.push(`${label} (couldn't load: ${err?.message ?? err})`);
      }
    }
    ctx.reply(lines.join("\n") || "No reactions.");
  },
});
