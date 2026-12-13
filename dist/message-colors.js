// @description Shows a colour swatch under messages that contain a hex colour like #FF0042 (port of Equicord's MessageColors)
// @version 1.0.0
// @author sunbird-equicord-ports

phoenix.ui.addMessageAccessory({
  placement: "content",
  render(ctx) {
    const content = ctx.message?.content;
    if (!content) return null;
    // Skip code, and anything glued to other word characters (so #12345678 and abc#fff don't count).
    const plain = content.replace(/```[\s\S]*?```|`[^`]*`/g, " ");
    const found = [...new Set([...plain.matchAll(/(?<![\w#&])#([0-9a-f]{6}|[0-9a-f]{3})(?![\w])/gi)].map((m) => m[1].toLowerCase()))];
    if (!found.length) return null;
    const hex = found[0].length === 3 ? [...found[0]].map((c) => c + c).join("") : found[0];
    const argb = (0xff000000 | parseInt(hex, 16)) >>> 0;
    const more = found.length > 1 ? `  (+${found.length - 1} more)` : "";
    return { text: `■ #${hex.toUpperCase()}${more}`, color: argb };
  },
});
