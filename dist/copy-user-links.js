// @description Copy a person's @mention or profile link from the user menu (desktop) or from a message's menu (ports of Equicord's CopyUserMention and CopyUserURLs)
// @version 1.0.0
// @author sunbird-equicord-ports

const copy = (text, what) => {
  phoenix.ui.copy(text);
  phoenix.ui.toast(`Copied ${what}`);
};

const mention = (id) => `<@${id}>`;
const link = (id) => `https://discord.com/users/${id}`;

if (phoenix.ui.addMenuAction) {
  phoenix.ui.addMenuAction({ target: "user", label: "Copy Mention", onPress: (ctx) => copy(mention(ctx.userId ?? ctx.id), "mention") });
  phoenix.ui.addMenuAction({ target: "user", label: "Copy Profile Link", onPress: (ctx) => copy(link(ctx.userId ?? ctx.id), "profile link") });
}

phoenix.ui.addMessageAction({
  label: "Copy Author Mention",
  visible: (ctx) => !!ctx.message?.author,
  onPress: (ctx) => copy(mention(ctx.message.author.id), "mention"),
});
phoenix.ui.addMessageAction({
  label: "Copy Author Profile Link",
  visible: (ctx) => !!ctx.message?.author,
  onPress: (ctx) => copy(link(ctx.message.author.id), "profile link"),
});
