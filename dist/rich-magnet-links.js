// @description Shows the name, size and tracker count under messages with a magnet link (port of Equicord's RichMagnetLinks)
// @version 1.0.0
// @author sunbird-equicord-ports

const size = (bytes) => {
  const u = ["B", "KB", "MB", "GB", "TB"];
  let i = 0, n = bytes;
  while (n >= 1024 && i < u.length - 1) { n /= 1024; i++; }
  return `${n.toFixed(i ? 1 : 0)} ${u[i]}`;
};

function describe(link) {
  const query = link.slice(link.indexOf("?") + 1);
  const params = new Map();
  let trackers = 0;
  for (const pair of query.split("&")) {
    const eq = pair.indexOf("=");
    if (eq < 0) continue;
    const key = pair.slice(0, eq);
    let value = pair.slice(eq + 1);
    try { value = decodeURIComponent(value.replace(/\+/g, " ")); } catch {}
    if (key === "tr") trackers++;
    else if (!params.has(key)) params.set(key, value);
  }
  const name = params.get("dn");
  const length = Number(params.get("xl"));
  const hash = /urn:bt(?:ih|mh):([0-9a-z]+)/i.exec(params.get("xt") ?? "")?.[1];
  const bits = [name ?? (hash ? `${hash.slice(0, 12)}…` : "Magnet link")];
  if (length > 0) bits.push(size(length));
  if (trackers) bits.push(`${trackers} tracker${trackers === 1 ? "" : "s"}`);
  return bits.join(" · ");
}

phoenix.ui.addMessageAccessory({
  placement: "content",
  render(ctx) {
    const links = ctx.message?.content?.match(/magnet:\?[^\s<>]+/gi);
    if (!links) return null;
    return { text: links.slice(0, 3).map((l) => `🧲 ${describe(l)}`).join("\n") };
  },
});
