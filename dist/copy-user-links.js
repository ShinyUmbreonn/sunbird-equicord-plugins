// @description Copy a person's @mention or profile link from the user menu (desktop) or from a message's menu (ports of Equicord's CopyUserMention and CopyUserURLs)
// @version 1.1.0
// @author sunbird-equicord-ports

const copy = (text, what) => { phoenix.ui.copy(text); phoenix.ui.toast(`Copied ${what}`); };
const rows = (idOf) => [
  { label: "Mention", onPress: (ctx) => copy(`<@${idOf(ctx)}>`, "mention") },
  { label: "Profile Link", onPress: (ctx) => copy(`https://discord.com/users/${idOf(ctx)}`, "profile link") },
  { label: "User ID", onPress: (ctx) => copy(String(idOf(ctx)), "user id") },
];
phoenix.ui.addMenuAction?.({ target: "user", label: "Copy User", children: rows((ctx) => ctx.userId ?? ctx.id) });
phoenix.ui.addMessageAction({ label: "Copy Author", visible: (ctx) => !!ctx.message?.author, onPress: (ctx) => copy(`<@${ctx.message.author.id}>`, "mention"), children: rows((ctx) => ctx.message.author.id) });
