// @description Logs who joins, leaves and moves between voice channels, shows /voicelog, and can notify you about the channel you're in (port of Equicord's VoiceChannelLog)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const settings = phoenix.settings.define({
  notify: { type: "switch", title: "Notify about my channel", description: "A banner when someone joins or leaves the voice channel you're in", default: false },
  keep: { type: "number", title: "Entries to keep", default: 200 },
});

const channelOf = new Map(); // userId -> channel id they were last seen in
let me = null;
phoenix.discord.me().then((u) => { me = u; }).catch(() => {});

const sig = phoenix.gateway.voiceStateUpdate;
if (!sig) {
  phoenix.log.warn("VoiceChannelLog: this Discord build doesn't pass voice state updates to plugins, so nothing will be logged");
} else {
  phoenix.on(sig, (v) => {
    if (!v?.user_id) return;
    const before = channelOf.get(v.user_id) ?? null;
    const after = v.channel_id ?? null;
    if (before === after) return; // mute/deafen/camera changes
    after ? channelOf.set(v.user_id, after) : channelOf.delete(v.user_id);

    const name = v.member?.nick ?? v.member?.user?.global_name ?? v.member?.user?.username ?? v.user_id;
    const kind = !before ? "joined" : !after ? "left" : "moved";
    const entry = { at: Date.now(), user: v.user_id, name, kind, from: before, to: after, guild: v.guild_id ?? null };
    const log = phoenix.storage.get("log") ?? [];
    log.push(entry);
    phoenix.storage.set("log", log.slice(-Math.max(10, Number(settings.keep) || 200)));

    const mine = me ? channelOf.get(me.id) : null;
    if (settings.notify && v.user_id !== me?.id && mine && (after === mine || before === mine)) {
      phoenix.ui.notify({ title: `${name} ${after === mine ? "joined" : "left"} your voice channel`, durationMs: 4000 });
    }
  });
}

phoenix.commands.register({
  name: "voicelog",
  description: "Show recent voice channel joins, leaves and moves",
  options: [{ name: "count", description: "How many entries (default 15)", type: "integer" }],
  execute(args, ctx) {
    const n = Math.min(Math.max(parseInt(args, 10) || 15, 1), 50);
    const log = (phoenix.storage.get("log") ?? []).slice(-n);
    if (!log.length) return void ctx.reply(sig ? "Nothing logged yet." : "This Discord build doesn't pass voice updates to plugins.");
    ctx.reply(
      log
        .map((e) => {
          const t = `<t:${Math.round(e.at / 1000)}:T>`;
          const where = e.kind === "moved" ? `<#${e.from}> → <#${e.to}>` : `<#${e.to ?? e.from}>`;
          return `${t} **${e.name}** ${e.kind} ${where}`;
        })
        .join("\n"),
    );
  },
});
