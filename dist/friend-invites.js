// @description /friendinvite create, view and revoke lets you manage your friend invite links (port of Equicord's FriendInvites)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions discord

const when = (iso) => (iso ? `<t:${Math.round(new Date(iso).getTime() / 1000)}:R>` : "never");
const line = (i) => `discord.gg/${i.code} · expires ${when(i.expires_at)} · used ${i.uses ?? 0}/${i.max_uses ?? "?"}`;

phoenix.commands.register({
  name: "friendinvite",
  description: "Links that add whoever opens them as your friend",
  subcommands: [
    { name: "create", description: "Make a link and copy it" },
    { name: "view", description: "Your active links" },
    { name: "revoke", description: "Turn off all your links" },
  ],
  async execute(_args, ctx) {
    const [action] = ctx.subcommand ?? [];
    try {
      const res = await (action === "create" ? phoenix.discord.post("/users/@me/invites", {}) : action === "revoke" ? phoenix.discord.delete("/users/@me/invites") : phoenix.discord.get("/users/@me/invites"));
      if (!res.ok) return void ctx.reply(`Discord refused it (HTTP ${res.status}).`);
      if (action === "revoke") return void ctx.reply("All friend invites revoked.");
      if (action === "create") { const i = res.json(); phoenix.ui.copy(`https://discord.gg/${i.code}`); return void ctx.reply(`${line(i)} · copied`); }
      const list = res.json();
      ctx.reply(list.length ? list.map(line).join("\n") : "You have no active friend invites.");
    } catch (e) { ctx.reply(`Couldn't reach Discord: ${e?.message ?? e}`); }
  },
});
