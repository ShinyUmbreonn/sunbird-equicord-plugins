// @description Lists the group chats you share with someone at the end of their profile (port of Equicord's MutualGroupDMs)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord

let channels = null;
let fetchedAt = 0;

async function groups() {
  if (channels && Date.now() - fetchedAt < 2 * 60 * 1000) return channels;
  const res = await phoenix.discord.get("/users/@me/channels");
  channels = res.ok ? (await res.json()).filter((c) => c.type === 3) : [];
  fetchedAt = Date.now();
  return channels;
}

phoenix.ui.addProfileSection({
  title: "Mutual group chats",
  async render({ userId }) {
    if (!userId) return null;
    try {
      const shared = (await groups()).filter((c) => (c.recipients ?? []).some((r) => r.id === userId));
      if (!shared.length) return null;
      return shared.map((c) => c.name || (c.recipients ?? []).map((r) => r.global_name || r.username).join(", ") || c.id).join("\n");
    } catch {
      return null;
    }
  },
});
