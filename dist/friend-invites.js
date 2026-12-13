// @description /friendinvite create, view and revoke lets you manage your friend invite links (port of Equicord's FriendInvites)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord

const when = (iso) => (iso ? `<t:${Math.round(new Date(iso).getTime() / 1000)}:R>` : "never");
const line = (i) => `discord.gg/${i.code} · expires ${when(i.expires_at)} · used ${i.uses ?? 0}/${i.max_uses ?? "?"}`;

phoenix.commands.register({
  name: "friendinvite",
  description: "Create, view or revoke your friend invite links",
  options: [
    {
      name: "action",
      description: "create, view or revoke",
      type: "text",
      required: true,
      choices: [
        { name: "create", value: "create" },
        { name: "view", value: "view" },
        { name: "revoke", value: "revoke" },
      ],
    },
  ],
  async execute(args, ctx) {
    const action = args.trim().toLowerCase();
    if (action === "create") {
      const res = await phoenix.discord.post("/users/@me/invites", {});
      return void ctx.reply(res.ok ? line(res.json()) : `Couldn't create an invite (HTTP ${res.status}).`);
    }
    if (action === "view") {
      const res = await phoenix.discord.get("/users/@me/invites");
      if (!res.ok) return void ctx.reply(`Couldn't load your invites (HTTP ${res.status}).`);
      const list = res.json();
      return void ctx.reply(list.length ? list.map(line).join("\n") : "You have no active friend invites.");
    }
    if (action === "revoke") {
      const res = await phoenix.discord.delete("/users/@me/invites");
      return void ctx.reply(res.ok ? "All friend invites revoked." : `Couldn't revoke them (HTTP ${res.status}).`);
    }
    ctx.reply("Usage: /friendinvite create | view | revoke");
  },
});
