// @description Shows how many members a server has, and how many are online, in its tooltip in the server list (port of Equicord's MemberCount)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord

const counts = new Map(); // guild id -> { members, online } or null while loading or when it failed
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const row = phoenix.ui.addServerTooltip?.({
  render({ guildId }) {
    if (!counts.has(guildId)) {
      counts.set(guildId, null);
      phoenix.discord.get(`/guilds/${guildId}?with_counts=true`).then(async (res) => {
        if (!res.ok) return;
        const g = await res.json();
        counts.set(guildId, { members: g.approximate_member_count, online: g.approximate_presence_count });
        row?.update?.(guildId);
      }).catch(() => {});
    }
    const c = counts.get(guildId);
    if (!c || c.members == null) return null;
    return [{ text: `${fmt(c.members)} members`, color: 0xffb5bac1 }, { text: c.online != null ? `${fmt(c.online)} online` : "", color: 0xff23a559 }];
  },
});
if (!row) phoenix.log.warn("MemberCount: this Phoenix build has no server tooltips");
