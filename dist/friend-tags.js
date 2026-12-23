// @description Give people a short tag and mention them by typing &tag in a message (after Equicord's FriendTags, whose tags filter the quick switcher)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions messages

const tags = () => phoenix.storage.get("tags") ?? {}; // tag -> user id
const TAG = /(?<![\w&])&([\p{L}\p{N}_-]{1,32})/gu;
const suggest = (typed) => Object.keys(tags()).filter((t) => t.includes(typed.toLowerCase().replace(/^&/, ""))).sort();

phoenix.messages.onSend((text) => {
  if (!text.includes("&") || text.includes("```")) return;
  const all = tags(), out = text.replace(TAG, (whole, t) => (all[t.toLowerCase()] ? `<@${all[t.toLowerCase()]}>` : whole));
  return out === text ? undefined : out;
});

phoenix.commands.register({
  name: "friendtag",
  description: "Tags that become mentions: type &tag in a message",
  subcommands: [
    { name: "add", description: "Tag someone", options: [{ name: "user", description: "Who", type: "user", required: true }, { name: "tag", description: "Letters, digits, - and _", type: "text", required: true, maxLength: 32 }] },
    { name: "remove", description: "Delete a tag", options: [{ name: "tag", description: "Which one", type: "text", required: true, autocomplete: suggest }] },
    { name: "list", description: "Your tags" },
  ],
  execute(_args, ctx) {
    const [sub] = ctx.subcommand ?? [], all = tags(), tag = String(ctx.options?.tag ?? "").toLowerCase().replace(/^&/, "");
    if (sub === "add") {
      if (!/^[\p{L}\p{N}_-]{1,32}$/u.test(tag)) return void ctx.reply("A tag is letters, digits, - and _, without spaces.");
      phoenix.storage.set("tags", { ...all, [tag]: ctx.options.user });
      return void ctx.reply(`&${tag} now mentions <@${ctx.options.user}>.`);
    }
    if (sub === "remove") {
      if (!all[tag]) return void ctx.reply(`There is no tag &${tag}.`);
      delete all[tag];
      phoenix.storage.set("tags", all);
      return void ctx.reply(`Removed &${tag}.`);
    }
    const rows = Object.entries(all).sort().map(([t, id]) => `&${t}: <@${id}>`);
    ctx.reply(rows.length ? rows.join("\n") : "No tags yet. Add one with /friendtag add.");
  },
});
