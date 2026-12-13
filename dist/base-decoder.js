// @description Adds "Decode Base64" to the message menu and shows what the message decodes to, only to you (port of Equicord's BaseDecoder)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions messages

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function decodeBase64(input) {
  const s = input.replace(/-/g, "+").replace(/_/g, "/").replace(/[\s=]+/g, "");
  if (!s || /[^A-Za-z0-9+/]/.test(s) || s.length % 4 === 1) return null;
  const bytes = [];
  let bits = 0, acc = 0;
  for (const c of s) {
    acc = (acc << 6) | ALPHABET.indexOf(c);
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      bytes.push((acc >> bits) & 0xff);
      acc &= (1 << bits) - 1;
    }
  }
  const text = utf8(bytes);
  if (!text) return null;
  // Reject results that are mostly control characters: that was not text.
  const chars = [...text];
  const printable = chars.filter((ch) => ch >= " " || ch === "\n" || ch === "\t").length;
  return printable / chars.length > 0.9 ? text : null;
}

// QuickJS has no TextDecoder. Strict UTF-8: returns null on any malformed sequence.
function utf8(bytes) {
  let out = "";
  for (let i = 0; i < bytes.length; ) {
    const b = bytes[i];
    let n = 0, cp = 0;
    if (b < 0x80) { cp = b; n = 0; }
    else if (b >= 0xc2 && b < 0xe0) { cp = b & 0x1f; n = 1; }
    else if (b >= 0xe0 && b < 0xf0) { cp = b & 0x0f; n = 2; }
    else if (b >= 0xf0 && b < 0xf5) { cp = b & 0x07; n = 3; }
    else return null;
    for (let k = 1; k <= n; k++) {
      const c = bytes[i + k];
      if (c === undefined || (c & 0xc0) !== 0x80) return null;
      cp = (cp << 6) | (c & 0x3f);
    }
    if ((n === 2 && cp < 0x800) || (n === 3 && (cp < 0x10000 || cp > 0x10ffff)) || (cp >= 0xd800 && cp < 0xe000)) return null;
    out += String.fromCodePoint(cp);
    i += n + 1;
  }
  return out;
}

phoenix.ui.addMessageAction({
  label: "Decode Base64",
  visible: (ctx) => !!ctx.message?.content,
  onPress(ctx) {
    const content = ctx.message.content.trim();
    const whole = decodeBase64(content);
    if (whole) return void ctx.reply(`**Decoded:**\n${whole}`);
    // Otherwise try every long token on its own.
    const found = (content.match(/[A-Za-z0-9+/_-]{8,}={0,2}/g) ?? [])
      .map((t) => [t, decodeBase64(t)])
      .filter(([, d]) => d);
    if (!found.length) return void ctx.reply("Nothing in that message decodes as Base64 text.");
    ctx.reply(found.map(([t, d]) => `\`${t}\` → ${d}`).join("\n"));
  },
});
