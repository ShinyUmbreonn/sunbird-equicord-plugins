// @description Adds "Permissions" to a person's menu in a server, listing what they can do and which role grants it (port of Equicord's PermissionsViewer)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions discord
// @platform desktop

const BITS = {
  CREATE_INSTANT_INVITE: 0, KICK_MEMBERS: 1, BAN_MEMBERS: 2, ADMINISTRATOR: 3, MANAGE_CHANNELS: 4, MANAGE_GUILD: 5, ADD_REACTIONS: 6,
  VIEW_AUDIT_LOG: 7, PRIORITY_SPEAKER: 8, STREAM: 9, VIEW_CHANNEL: 10, SEND_MESSAGES: 11, SEND_TTS_MESSAGES: 12, MANAGE_MESSAGES: 13,
  EMBED_LINKS: 14, ATTACH_FILES: 15, READ_MESSAGE_HISTORY: 16, MENTION_EVERYONE: 17, USE_EXTERNAL_EMOJIS: 18, VIEW_GUILD_INSIGHTS: 19,
  CONNECT: 20, SPEAK: 21, MUTE_MEMBERS: 22, DEAFEN_MEMBERS: 23, MOVE_MEMBERS: 24, USE_VAD: 25, CHANGE_NICKNAME: 26, MANAGE_NICKNAMES: 27,
  MANAGE_ROLES: 28, MANAGE_WEBHOOKS: 29, MANAGE_GUILD_EXPRESSIONS: 30, USE_APPLICATION_COMMANDS: 31, REQUEST_TO_SPEAK: 32, MANAGE_EVENTS: 33,
  MANAGE_THREADS: 34, CREATE_PUBLIC_THREADS: 35, CREATE_PRIVATE_THREADS: 36, USE_EXTERNAL_STICKERS: 37, SEND_MESSAGES_IN_THREADS: 38,
  USE_EMBEDDED_ACTIVITIES: 39, MODERATE_MEMBERS: 40, USE_SOUNDBOARD: 42, CREATE_GUILD_EXPRESSIONS: 43, CREATE_EVENTS: 44,
  USE_EXTERNAL_SOUNDS: 45, SEND_VOICE_MESSAGES: 46, SEND_POLLS: 49, USE_EXTERNAL_APPS: 50,
};
const pretty = (k) => k.toLowerCase().split("_").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
const has = (perms, bit) => ((perms >> BigInt(bit)) & 1n) === 1n;

async function json(path) {
  const res = await phoenix.discord.get(path);
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
}

async function show(guildId, userId) {
  try {
    const [roles, guild, profile] = await Promise.all([
      json(`/guilds/${guildId}/roles`),
      json(`/guilds/${guildId}`),
      json(`/users/${userId}/profile?with_mutual_guilds=false&guild_id=${guildId}`),
    ]);
    const mine = new Set(profile.guild_member?.roles ?? []);
    const granted = roles.filter((r) => r.id === guildId || mine.has(r.id)).sort((a, b) => b.position - a.position);
    const holds = (bit) => granted.filter((r) => has(BigInt(r.permissions), bit)).map((r) => r.name);
    const admin = holds(BITS.ADMINISTRATOR);
    const lines = Object.entries(BITS).map(([key, bit]) => [pretty(key), holds(bit)]).filter((x) => x[1].length).map(([k, from]) => `${k}: ${from.join(", ")}`);
    phoenix.ui.openPage({ title: `${profile.user?.global_name || profile.user?.username || userId} in ${guild.name}`, sections: [
      ...(guild.owner_id === userId ? [{ type: "notice", title: "Server owner", text: "Has every permission, whatever the roles say." }] : admin.length ? [{ type: "notice", title: "Administrator", text: `Has every permission, from ${admin.join(", ")}.` }] : []),
      { type: "text", title: "Roles", text: granted.map((r) => r.name).join(", ") },
      { type: "text", title: "Permissions and the roles they come from", text: lines.join("\n") || "None." },
      { type: "text", text: "Channels can add or take away permissions on top of these." },
      { type: "buttons", buttons: [{ label: "Copy", onPress: () => { phoenix.ui.copy(lines.join("\n")); phoenix.ui.toast("Copied"); } }] },
    ] });
  } catch (e) {
    phoenix.ui.toast(`Permissions: ${e?.message ?? e}`);
  }
}

// A person's menu says who it is on, but not in which server: that is the open one.
const guildOf = (ctx) => ctx.guildId ?? phoenix.here?.()?.guildId;
phoenix.ui.addMenuAction?.({
  target: "user",
  label: "Permissions",
  visible: (ctx) => !!guildOf(ctx) && !!(ctx.userId ?? ctx.id),
  onPress: (ctx) => show(guildOf(ctx), ctx.userId ?? ctx.id),
});
