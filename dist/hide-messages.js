// @description Adds Hide Message to a message's menu: it disappears for you only, and stays gone when the channel reloads (port of Equicord's HideMessages)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions messages discord

const KEEP = 2000;
let hidden = phoenix.storage.get("hidden") ?? [];
const save = (l) => { hidden = l.slice(-KEEP); phoenix.storage.set("hidden", hidden); };

phoenix.ui.addMessageAction({
  label: "Hide Message",
  onPress(ctx) {
    const channel = ctx.message?.channel_id ?? ctx.channelId;
    save([...hidden.filter((id) => id !== ctx.messageId), ctx.messageId]);
    phoenix.messages.deleteLocal(channel, ctx.messageId);
  },
});

phoenix.discord.onResponse({ method: "GET", pathPrefix: "/channels/", pathSuffix: "/messages" }, (res) => {
  if (res.status !== 200 || !hidden.length) return;
  const page = res.json();
  if (!Array.isArray(page)) return;
  const gone = new Set(hidden), kept = page.filter((m) => !gone.has(m.id));
  if (kept.length !== page.length) return { body: kept };
});

phoenix.commands.register({
  name: "unhide",
  description: "Bring back messages you hid",
  options: [{ name: "which", description: "The last one, or all of them", type: "text", choices: [{ name: "last", value: "last" }, { name: "all", value: "all" }] }],
  execute(args, ctx) {
    if (!hidden.length) return void ctx.reply("You haven't hidden any messages.");
    const all = (ctx.options?.which ?? args) === "all", count = all ? hidden.length : 1;
    save(all ? [] : hidden.slice(0, -1));
    ctx.reply(`${count} message${count === 1 ? "" : "s"} will be back the next time the channel loads its history.`);
  },
});
