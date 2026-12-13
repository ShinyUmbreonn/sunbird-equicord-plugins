// @description Lists a person's connected accounts (GitHub, Steam, Twitch...) at the end of their profile (port of Equicord's ShowConnections)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord

const NAMES = { github: "GitHub", steam: "Steam", twitch: "Twitch", twitter: "Twitter", youtube: "YouTube", spotify: "Spotify", reddit: "Reddit", xbox: "Xbox", playstation: "PlayStation", battlenet: "Battle.net", epicgames: "Epic Games", tiktok: "TikTok", instagram: "Instagram", facebook: "Facebook", domain: "Website", bluesky: "Bluesky", mastodon: "Mastodon", crunchyroll: "Crunchyroll", leagueoflegends: "League of Legends", riotgames: "Riot Games", ebay: "eBay", paypal: "PayPal", bungie: "Bungie.net", roblox: "Roblox" };

phoenix.ui.addProfileSection({
  title: "Connections",
  async render({ userId }) {
    if (!userId) return null;
    try {
      const res = await phoenix.discord.get(`/users/${userId}/profile?with_mutual_guilds=false`);
      if (!res.ok) return null;
      const accounts = (await res.json()).connected_accounts ?? [];
      if (!accounts.length) return null;
      return accounts.map((a) => `${NAMES[a.type] ?? a.type}: ${a.name}${a.verified ? " ✓" : ""}`).join("\n");
    } catch {
      return null;
    }
  },
});
