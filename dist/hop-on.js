// @description Opens a configurable link whenever a message matching your regex arrives, like "hop on fortnite" launching the game (port of Equicord's HopOn, desktop)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord http
// @platform desktop

const settings = phoenix.settings.define({
  regex: { type: "text", title: "Trigger regex", default: "hop on (?:fortnite|fn)" },
  url: {
    type: "text",
    title: "Link to open",
    description: "https://, http:// or discord:// only",
    default: "https://store.epicgames.com/en-US/p/fortnite",
  },
  notice: { type: "notice", title: "Opens a link for anyone who can send you the trigger phrase, so keep the regex specific." },
});

let me = null;
phoenix.discord?.me?.().then((u) => { me = u; }).catch(() => {});

phoenix.on(phoenix.gateway.messageCreate, (m) => {
  if (!m.content || m.author?.id === me?.id) return;
  let re;
  try { re = new RegExp(settings.regex, "i"); } catch { return; }
  if (!re.test(m.content)) return;
  try { phoenix.ui.openUrl(settings.url); } catch (e) { phoenix.log.warn("HopOn: couldn't open the link:", e.message); }
});
