// @description Draws Markdown tables in messages as lined-up tables (port of Equicord's MarkdownTables)
// @version 1.0.0
// @author sunbird-equicord-ports

const cells = (l) => l.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|").replace(/(\*\*|__|~~|`)(.+?)\1/g, "$2"));
const RULE = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)+\|?\s*$/;
// Wide characters (CJK, emoji) take two columns of a code block.
const wide = (s) => [...s].reduce((n, c) => n + (/[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6]|\p{Emoji_Presentation}/u.test(c) ? 2 : 1), 0);

function tables(text) {
  const lines = text.replace(/```[\s\S]*?```/g, "").split("\n"), out = [];
  for (let i = 1; i < lines.length; i++) {
    if (!RULE.test(lines[i]) || !lines[i - 1].includes("|")) continue;
    const head = cells(lines[i - 1]), rule = cells(lines[i]);
    if (head.length !== rule.length) continue;
    const rows = [head];
    let j = i + 1;
    for (; j < lines.length && lines[j].includes("|"); j++) rows.push(head.map((_, c) => cells(lines[j])[c] ?? ""));
    const size = head.map((_, c) => Math.max(3, ...rows.map((r) => wide(r[c]))));
    const pad = (s, c) => { const n = size[c] - wide(s), right = rule[c].endsWith(":"), left = rule[c].startsWith(":"); const before = right ? (left ? Math.floor(n / 2) : n) : 0; return " ".repeat(before) + s + " ".repeat(n - before); };
    const draw = (r) => r.map(pad).join(" │ ").trimEnd();
    out.push([draw(head), size.map((n) => "─".repeat(n)).join("─┼─"), ...rows.slice(1).map(draw)].join("\n"));
    i = j;
  }
  return out;
}

phoenix.ui.addMessageAccessory({
  placement: "content",
  render(ctx) {
    const text = ctx.message?.content;
    if (!text?.includes("|") || !text.includes("--")) return null;
    const found = tables(text);
    return found.length ? { text: found.map((t) => `\`\`\`\n${t.replace(/```/g, "'''")}\n\`\`\``).join("\n"), markup: true } : null;
  },
});
