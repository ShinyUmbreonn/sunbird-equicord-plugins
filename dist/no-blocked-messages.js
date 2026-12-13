// @description Hides messages from people you've blocked instead of showing "blocked message" rows, live and in channel history (port of Equicord's NoBlockedMessages)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const blocked = new Set();
let fetchedAt = 0;

async function refresh(force) {
  if (!force && Date.now() - fetchedAt < 5 * 60 * 1000) return;
  fetchedAt = Date.now();
  try {
    const res = await phoenix.discord.get("/users/@me/relationships");
    if (!res.ok) return;
    const list = await res.json();
    blocked.clear();
    for (const r of list) if (r.type === 2) blocked.add(r.user?.id ?? r.id);
  } catch (e) {
    phoenix.log.warn(`NoBlockedMessages: couldn't read your block list (${e?.message ?? e})`);
  }
}
refresh(true);

phoenix.hook(phoenix.gateway.messageCreate, {
  before(m) {
    refresh(false);
    if (m?.author && blocked.has(m.author.id)) return false;
  },
});

phoenix.discord.onResponse({ method: "GET", pathPrefix: "/channels/", pathSuffix: "/messages" }, async (res) => {
  if (res.status !== 200) return;
  await refresh(false);
  if (!blocked.size) return;
  const page = res.json();
  if (!Array.isArray(page)) return;
  const kept = page.filter((m) => !blocked.has(m.author?.id));
  if (kept.length !== page.length) return { body: kept };
});
