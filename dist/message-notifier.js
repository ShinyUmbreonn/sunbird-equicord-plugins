// @description Shows a notification when chosen people send a message in a channel you're not looking at (port of Equicord's MessageNotifier)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const S = phoenix.settings.define({
  users: { type: "text", title: "User IDs to be notified about", description: "Separated by commas. People can also be added from their right-click menu.", default: "" },
  openChannel: { type: "switch", title: "Also when their channel is open", default: false },
  servers: { type: "switch", title: "In servers, not only DMs", default: true },
});

let me = null;
const refresh = () => phoenix.discord.me().then((u) => { me = u; }).catch(() => {});
refresh();
phoenix.onAccountSwitch?.(refresh);
const myId = () => phoenix.here?.()?.userId ?? me?.id;

const typed = () => String(S.users ?? "").split(/[,\s]+/).filter(Boolean);
const added = () => phoenix.storage.get("users") ?? [];
const watched = (id) => typed().includes(id) || added().includes(id);

const idOf = (ctx) => ctx.userId ?? ctx.id;
phoenix.ui.addMenuAction?.({ target: "user", label: "Notify Me About Messages", visible: (ctx) => idOf(ctx) !== myId() && !watched(idOf(ctx)), onPress(ctx) { phoenix.storage.set("users", [...added(), idOf(ctx)]); phoenix.ui.toast("You'll be told when they write"); } });
phoenix.ui.addMenuAction?.({ target: "user", label: "Stop Notifying Me", visible: (ctx) => watched(idOf(ctx)), onPress(ctx) {
  phoenix.storage.set("users", added().filter((x) => x !== idOf(ctx)));
  phoenix.ui.toast(typed().includes(idOf(ctx)) ? "They are listed in this plugin's settings; remove the id there" : "Stopped");
} });

phoenix.on(phoenix.gateway.messageCreate, (m) => {
  if ((m.type ?? 0) !== 0 && m.type !== 19) return; // normal messages and replies only
  if (!m.author || m.author.id === myId() || !watched(m.author.id) || (m.guild_id && !S.servers)) return;
  if (!S.openChannel && phoenix.here?.()?.channelId === m.channel_id) return;
  const name = m.member?.nick ?? m.author.global_name ?? m.author.username;
  phoenix.ui.notify({
    title: `${name} sent a message`,
    body: m.content ? m.content.slice(0, 140) : m.attachments?.length ? "An attachment" : `In ${m.guild_id ? "a server channel" : "your DMs"}`,
    image: m.author.avatar ? `https://cdn.discordapp.com/avatars/${m.author.id}/${m.author.avatar}.png?size=64` : undefined,
    onPress: () => phoenix.ui.openUrl?.(`discord://-/channels/${m.guild_id ?? "@me"}/${m.channel_id}/${m.id}`),
  });
});
