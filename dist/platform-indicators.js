// @description Shows which device someone is on (desktop, phone, browser or console) in the member list, DMs and next to their messages (port of Equicord's PlatformIndicators)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway

const redraw = (id) => { for (const p of places) p?.update?.(id); };
const S = phoenix.settings.define({
  list: { type: "switch", title: "In the member list and DMs", default: true, onChange: () => redraw() },
  messages: { type: "switch", title: "Next to messages", default: true, onChange: () => redraw() },
  colored: { type: "switch", title: "Color by status", default: true, onChange: () => redraw() },
  mobileOnly: { type: "switch", title: "Only phones", default: false, onChange: () => redraw() },
});
const path = (d) => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const ICON = {
  desktop: ["🖥", path("M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7v2h3v2H8v-2h3v-2H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2Zm0 2v10h16V5H4Z")],
  mobile: ["📱", path("M8 1h8a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V3c0-1.1.9-2 2-2Zm0 3v14h8V4H8Zm4 15.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z")],
  web: ["🌐", path("M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 9h-3a15 15 0 0 0-1.4-5.6A8 8 0 0 1 18.9 11ZM12 4c.8 1 1.7 3.4 1.9 7h-3.8c.2-3.6 1.1-6 1.9-7ZM9.5 5.4A15 15 0 0 0 8.1 11h-3a8 8 0 0 1 4.4-5.6ZM5.1 13h3c.1 2.2.6 4.1 1.4 5.6A8 8 0 0 1 5.1 13Zm6.9 7c-.8-1-1.7-3.4-1.9-7h3.8c-.2 3.6-1.1 6-1.9 7Zm2.5-1.4c.8-1.5 1.3-3.4 1.4-5.6h3a8 8 0 0 1-4.4 5.6Z")],
  embedded: ["🎮", path("M7 6h10a5 5 0 0 1 5 5v3a4 4 0 0 1-7.2 2.4L14.5 16h-5l-.3.4A4 4 0 0 1 2 14v-3a5 5 0 0 1 5-5Zm0 3v2H5v2h2v2h2v-2h2v-2H9V9H7Zm9.5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z")],
};
const COLOR = { online: 0xff23a55a, idle: 0xfff0b232, dnd: 0xfff23f43 };
const GREY = 0xff80848e;

const on = new Map(); // user id -> { desktop: "online", … }
function take(id, clients) {
  if (!id) return;
  const now = clients && Object.keys(clients).length ? clients : null;
  if (JSON.stringify(on.get(id) ?? null) === JSON.stringify(now)) return;
  now ? on.set(id, now) : on.delete(id);
  redraw(id);
}
const listen = (name, fn) => { const sig = phoenix.gateway[name]; if (sig) phoenix.on(sig, (p) => { if (p) fn(p); }); };

function render(id, wanted) {
  const clients = wanted && on.get(id);
  if (!clients) return null;
  const kinds = Object.keys(ICON).filter((k) => clients[k] && (!S.mobileOnly || k === "mobile"));
  const color = (k) => (S.colored ? COLOR[clients[k]] ?? GREY : GREY);
  return kinds.length ? { text: kinds.map((k) => ICON[k][0]).join(""), color: color(kinds[0]), icons: kinds.map((k) => ({ svg: ICON[k][1], color: color(k) })) } : null;
}
const places = [
  phoenix.ui.addMemberDecoration?.({ render: ({ userId }) => render(userId, S.list) }),
  phoenix.ui.addMessageHeaderDecoration?.({ render: ({ userId }) => render(userId, S.messages) }),
];
listen("presenceUpdate", (p) => take(p.user?.id, p.client_status));
listen("readySupplemental", (r) => { for (const p of [...(r.merged_presences?.friends ?? []), ...(r.merged_presences?.guilds ?? []).flat()]) take(p.user_id ?? p.user?.id, p.client_status); });
// Your own devices come in a list of sessions instead.
listen("sessionsReplace", (all) => {
  const id = phoenix.here?.()?.userId, clients = {};
  for (const s of Array.isArray(all) ? all : all.sessions ?? []) { const c = s.client_info?.client; if (c && c !== "unknown" && s.status !== "offline") clients[c] = s.status; }
  take(id, clients);
});
