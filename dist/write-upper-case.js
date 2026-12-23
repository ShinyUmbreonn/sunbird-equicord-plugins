// @description Capitalises the first letter of every sentence in the messages you send (port of Equicord's WriteUpperCase)
// @version 1.1.0
// @author sunbird-equicord-ports
// @permissions messages

const settings = phoenix.settings.define({
  blocked: {
    type: "text",
    title: "Don't capitalise sentences starting with",
    description: "Comma separated",
    default: "http, https, ok",
  },
});

const SENTENCE_END = /([.!?]+['")\]]*)(\s+)/;

phoenix.messages.onSend((text) => {
  // Leave slash-like input, code blocks and mentions alone.
  if (!text || text.includes("```") || /^(?:[\/+]|s[\/|$#@!])/.test(text)) return;
  const blocked = settings.blocked.split(",").map((w) => w.trim().toLowerCase()).filter(Boolean);
  const parts = text.split(SENTENCE_END);
  // split() with two capture groups yields [sentence, punct, space, sentence, punct, space, ...]
  for (let i = 0; i < parts.length; i += 3) {
    const s = parts[i];
    if (!s || blocked.some((w) => s.toLowerCase().startsWith(w))) continue;
    const first = s.search(/\S/);
    if (first < 0) continue;
    const ch = s[first];
    // Skip mentions, emoji tokens, URLs and anything that isn't a letter.
    if (ch === "<" || ch === ":" || !/\p{L}/u.test(ch)) continue;
    parts[i] = s.slice(0, first) + ch.toUpperCase() + s.slice(first + 1);
  }
  const out = parts.join("");
  return out === text ? undefined : out;
});
