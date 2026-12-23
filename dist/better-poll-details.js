// @description Adds Poll Voters to a poll's menu: who voted for what (port of Equicord's BetterPollDetails)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord

const label = (a) => [a.poll_media?.emoji?.id ? null : a.poll_media?.emoji?.name, a.poll_media?.text].filter(Boolean).join(" ") || `Answer ${a.answer_id}`;

phoenix.ui.addMessageAction({
  label: "Poll Voters",
  visible: (ctx) => !!ctx.message?.poll?.answers?.length,
  async onPress(ctx) {
    const m = ctx.message, channel = m.channel_id ?? ctx.channelId;
    const count = new Map((m.poll.results?.answer_counts ?? []).map((c) => [c.id, c.count])), sections = [];
    try {
      for (const a of m.poll.answers) {
        const total = count.get(a.answer_id);
        let who = "Nobody";
        if (total !== 0) {
          const res = await phoenix.discord.get(`/channels/${channel}/polls/${m.id}/answers/${a.answer_id}?limit=100`);
          const users = res.ok ? res.json().users ?? [] : null;
          who = users ? users.map((u) => u.global_name || u.username).join(", ") || "Nobody" : `Couldn't load them (HTTP ${res.status})`;
          if (users && total > users.length) who += ` and ${total - users.length} more`;
        }
        sections.push({ type: "text", title: `${label(a)}${total === undefined ? "" : ` (${total})`}`, text: who });
      }
      phoenix.ui.openPage({ title: m.poll.question?.text || "Poll", sections });
    } catch (e) { phoenix.ui.toast(`Couldn't load the voters: ${e?.message ?? e}`); }
  },
});
