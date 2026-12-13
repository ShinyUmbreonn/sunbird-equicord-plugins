// @description Rewrites canary.discord.com and ptb.discord.com links in messages you send to plain discord.com (port of Equicord's NormalizeMessageLinks)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions messages

phoenix.messages.onSend((text) => {
  const out = text.replace(/\b(https?:\/\/)(?:canary\.|ptb\.)(discord(?:app)?\.com\/)/gi, "$1$2");
  return out === text ? undefined : out;
});
