// @description Silences @mention pings from chosen people while their normal messages stay visible (port of Equicord's SilenceUsers)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway

const settings = phoenix.settings.define({
  users: { type: "text", title: "Silenced user IDs", description: "Separated by commas", default: "" },
});

const muted = () => new Set(settings.users.split(/[,\s]+/).filter(Boolean));

function strip(m) {
  if (!m?.author || !muted().has(String(m.author.id))) return;
  m.mention_everyone = false;
  m.mention_roles = [];
  m.mentions = [];
  return m;
}

phoenix.hook(phoenix.gateway.messageCreate, { before: strip });
phoenix.hook(phoenix.gateway.messageUpdate, { before: strip });
