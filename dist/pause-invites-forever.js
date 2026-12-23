// @description Adds Pause Invites to the menu of a server you manage: nobody can join until you resume them (port of Equicord's PauseInvitesForever)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions discord
// @platform desktop

const FLAG = "INVITES_DISABLED";
phoenix.ui.addMenuAction?.({
  target: "guild",
  label: "Pause or Resume Invites",
  async onPress(ctx) {
    const id = ctx.guildId ?? ctx.id;
    try {
      const res = await phoenix.discord.get(`/guilds/${id}`);
      if (!res.ok) return phoenix.ui.toast(`Couldn't read the server (HTTP ${res.status})`);
      const g = res.json(), paused = g.features.includes(FLAG);
      const ask = paused ? ["Resume invites?", "People can join this server again.", "Resume"] : ["Pause invites?", "Nobody can join until you resume them from this menu.", "Pause"];
      if ((await phoenix.ui.choose({ title: `${g.name}: ${ask[0]}`, message: ask[1], options: [ask[2], "Cancel"] })) !== 0) return;
      const done = await phoenix.discord.patch(`/guilds/${id}`, { features: paused ? g.features.filter((f) => f !== FLAG) : [...g.features, FLAG] });
      phoenix.ui.toast(done.ok ? (paused ? "Invites resumed" : "Invites paused") : done.status === 403 ? "You need Manage Server for that" : `Couldn't change it (HTTP ${done.status})`);
    } catch (e) { phoenix.ui.toast(`Couldn't change it: ${e?.message ?? e}`); }
  },
});
