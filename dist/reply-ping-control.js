// @description Decides whether replies to your messages ping you: never by default, always, or per person with allow and block lists (port of Equicord's ReplyPingControl)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const settings = phoenix.settings.define({
  always: { type: "switch", title: "Always get pinged on replies", default: false },
  allow: {
    type: "text",
    title: "Always ping me for replies from",
    description: "User IDs, separated by commas. Ignored while \"always\" is on.",
    default: "",
  },
  block: { type: "text", title: "Never ping me for replies from", description: "User IDs, separated by commas", default: "" },
});

const ids = (s) => new Set(s.split(/[,\s]+/).filter(Boolean));

let me = null;
phoenix.discord.me().then((u) => { me = u; }).catch(() => {});

phoenix.hook(phoenix.gateway.messageCreate, {
  before(m) {
    if (!me || !m.author || m.author.id === me.id) return;
    if (m.referenced_message?.author?.id !== me.id) return;

    const mentions = Array.isArray(m.mentions) ? m.mentions : [];
    const without = mentions.filter((u) => u.id !== me.id);
    const author = m.author.id;
    if (ids(settings.block).has(author)) {
      m.mentions = without;
      return m;
    }
    if (settings.always || ids(settings.allow).has(author)) {
      if (!mentions.some((u) => u.id === me.id)) without.push(me);
      m.mentions = without;
    } else {
      m.mentions = without;
    }
    return m;
  },
});
