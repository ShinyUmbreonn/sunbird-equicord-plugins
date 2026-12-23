// @description Explains tone indicators like /srs and /j under messages that use them (port of Equicord's ToneIndicators)
// @version 1.1.0
// @author sunbird-equicord-ports

const settings = phoenix.settings.define({
  prefix: { type: "text", title: "Prefix", description: "What comes before an indicator", default: "/", onChange: () => compile() },
  custom: { type: "text", title: "Your own indicators", description: "Format: jk=Joking; ez=Easy", default: "", onChange: () => compile() },
});

const DEFAULTS = {
  j: "Joking", hj: "Half joking", s: "Sarcastic", sarc: "Sarcastic", srs: "Serious", p: "Platonic", r: "Romantic",
  c: "Copypasta", l: "Lyrics", ly: "Lyrics", lh: "Light hearted", nbh: "Nobody here", m: "Metaphorical",
  li: "Literal", lit: "Literal", rh: "Rhetorical", rt: "Rhetorical question", t: "Teasing", nm: "Not mad",
  lu: "A little upset", mad: "Mad", g: "Genuine", gen: "Genuine", f: "Fake", hyp: "Hyperbole",
  th: "Threat", cb: "Clickbait", ij: "Inside joke", q: "Quote", ref: "Reference", pc: "Positive connotation",
  nc: "Negative connotation", neg: "Negative connotation", pos: "Positive connotation", jk: "Just kidding", x: "Sexual intent",
  nx: "Non-sexual intent", nsx: "Non-sexual intent", ay: "Affectionate yelling", ox: "Opposite of what is said",
};

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function table() {
  const t = { ...DEFAULTS };
  for (const part of settings.custom.split(";")) {
    const [k, ...v] = part.split("=");
    if (k?.trim() && v.length) t[k.trim().toLowerCase().replace(/^_/, "")] = v.join("=").trim();
  }
  return t;
}

let prefix, t, re, row = null;
function compile() {
  prefix = settings.prefix || "/";
  t = table();
  // The indicator must follow whitespace and end the word: that leaves s/old/new and URLs alone.
  re = new RegExp(`(?:^|\\s)${esc(prefix)}(${Object.keys(t).sort((a, b) => b.length - a.length).map(esc).join("|")})(?=\\s|$|[^\\s\\w/])`, "giu");
  row?.update?.();
}
compile();

row = phoenix.ui.addMessageAccessory({
  placement: "content",
  render(ctx) {
    const content = ctx.message?.content;
    if (!content?.includes(prefix)) return null;
    const seen = new Map();
    for (const m of content.matchAll(re)) seen.set(m[1].toLowerCase(), t[m[1].toLowerCase()]);
    if (!seen.size) return null;
    return { text: [...seen].map(([k, v]) => `${prefix}${k} = ${v}`).join("  ·  ") };
  },
});
