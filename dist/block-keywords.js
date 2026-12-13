// @description Hides messages containing words or patterns you list, live and in channel history (port of Equicord's BlockKeywords)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const S = phoenix.settings.define({
  blockedWords: { type: "text", title: "Blocked words", description: "Comma separated. In regex mode, commas inside [...] and {n,m} are kept.", default: "", onChange: () => compile() },
  useRegex: { type: "switch", title: "Treat each entry as a regular expression", default: false, onChange: () => compile() },
  caseSensitive: { type: "switch", title: "Case sensitive", default: false, onChange: () => compile() },
  hideOwn: { type: "switch", title: "Hide my own messages too", default: false },
});

function splitPatterns(input) {
  return String(input)
    .replace(/\[([^\]]*)\]/g, (m) => m.replace(/,/g, "\x00"))
    .replace(/\{(\d+,?\d*|,\d+)\}/g, (m) => m.replace(",", "\x00"))
    .split(",")
    .map((s) => s.replace(/\x00/g, ",").trim())
    .filter(Boolean);
}

let patterns = [];
function compile() {
  const flags = S.caseSensitive ? "" : "i";
  patterns = [];
  for (const p of splitPatterns(S.blockedWords)) {
    try { patterns.push(new RegExp(S.useRegex ? p : `\\b${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, flags)); }
    catch (e) { phoenix.log.warn(`BlockKeywords: skipping "${p}" (${e.message})`); }
  }
}
compile();

let me = null;
phoenix.discord.me().then((u) => { me = u; }).catch(() => {});
const hit = (m) => !!m?.content && (S.hideOwn || m.author?.id !== me?.id) && patterns.some((re) => re.test(m.content));

phoenix.hook(phoenix.gateway.messageCreate, { before: (m) => (hit(m) ? false : undefined) });

phoenix.discord.onResponse({ method: "GET", pathPrefix: "/channels/", pathSuffix: "/messages" }, (res) => {
  if (res.status !== 200 || !patterns.length) return;
  const page = res.json();
  if (!Array.isArray(page)) return;
  const kept = page.filter((m) => !hit(m));
  if (kept.length !== page.length) return { body: kept };
});
