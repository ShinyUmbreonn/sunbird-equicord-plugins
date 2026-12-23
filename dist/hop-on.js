// @description Opens a configurable link whenever a message matching your regex arrives, like "hop on fortnite" launching the game (port of Equicord's HopOn, desktop)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions gateway discord http
// @platform desktop

const S = phoenix.settings.define({
  regex: { type: "text", title: "Trigger regex", default: "hop on (?:fortnite|fn)" },
  url: { type: "text", title: "Link to open", description: "https://, http:// or discord:// only", default: "https://store.epicgames.com/en-US/p/fortnite" },
  users: { type: "text", title: "Only from these user IDs", description: "Separated by commas. Empty means anyone.", default: "" },
  cooldown: { type: "number", title: "Seconds before it can open again", default: 60 },
  notice: { type: "notice", title: "Opens a link for anyone who can send you the trigger phrase, so keep the regex specific." },
});

let me = null, last = 0;
const refresh = () => phoenix.discord?.me?.().then((u) => { me = u; }).catch(() => {});
refresh();
phoenix.onAccountSwitch?.(refresh);

phoenix.on(phoenix.gateway.messageCreate, (m) => {
  if (!m.content || m.author?.id === (phoenix.here?.()?.userId ?? me?.id)) return;
  const only = String(S.users ?? "").split(/[,\s]+/).filter(Boolean);
  if (only.length && !only.includes(m.author?.id)) return;
  let re;
  try { re = new RegExp(S.regex, "i"); } catch { return; }
  if (!re.test(m.content) || Date.now() - last < (Number(S.cooldown) || 0) * 1000) return;
  last = Date.now();
  try { phoenix.ui.openUrl(S.url); } catch (e) { phoenix.log.warn("HopOn: couldn't open the link:", e.message); }
});
