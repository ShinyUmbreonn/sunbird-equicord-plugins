// @description Shows a notification when chosen people send a message in a channel you're not looking at (port of Equicord's MessageNotifier)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const settings = phoenix.settings.define({
  users: { type: "text", title: "User IDs to be notified about", description: "Separated by commas", default: "" },
});

let me = null;
phoenix.discord.me().then((u) => { me = u; }).catch(() => {});

phoenix.on(phoenix.gateway.messageCreate, (m) => {
  if (m.type !== 0 && m.type !== 19) return; // normal messages and replies only
  if (!m.author || m.author.id === me?.id) return;
  const ids = settings.users.split(/[,\s]+/).filter(Boolean);
  if (!ids.includes(m.author.id)) return;

  const name = m.member?.nick ?? m.author.global_name ?? m.author.username;
  const place = m.guild_id ? "a server channel" : "your DMs";
  phoenix.ui.notify({
    title: `${name} sent a message`,
    body: m.content ? m.content.slice(0, 140) : `In ${place}`,
    image: m.author.avatar ? `https://cdn.discordapp.com/avatars/${m.author.id}/${m.author.avatar}.png?size=64` : undefined,
  });
});
