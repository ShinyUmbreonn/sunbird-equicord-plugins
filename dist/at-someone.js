// @description @someone in a message mentions a random member of the server, group or DM (port of Equicord's AtSomeone)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway messages

const EVERY = 4000;
let pool = [], place = null;

// The members Phoenix has seen of the open server, or the people in the open DM. Read ahead, since a message can't wait for it.
async function load({ guildId, channelId, userId }) {
  if (guildId) return (await phoenix.stores.sql("SELECT k FROM members WHERE k LIKE ? LIMIT 10000", `${guildId}:%`)).map((r) => String(r.k).split(":")[1]).filter((id) => id && id !== userId);
  if (!channelId) return [];
  const [row] = await phoenix.stores.sql("SELECT CAST(v AS TEXT) AS v FROM channels WHERE k = ?", channelId);
  const c = row ? JSON.parse(row.v) : {};
  return (c.recipient_ids ?? c.recipients?.map((u) => u.id ?? u) ?? []).map(String).filter((id) => id !== userId);
}
const spot = (h) => h.guildId ?? h.channelId;
async function refresh() {
  const here = phoenix.here?.();
  if (!here || spot(here) === place) return;
  try {
    const found = await load(here);
    if (spot(phoenix.here()) !== spot(here)) return;
    pool = found;
    if (found.length) place = spot(here); // nothing yet: Phoenix may still be filling its cache
  } catch (e) { phoenix.log.debug(`AtSomeone: ${e.message}`); }
}
(async () => { for (;;) { await refresh(); await phoenix.sleep(EVERY); } })();

phoenix.messages.onSend((text) => {
  if (!/@someone\b/.test(text)) return;
  const here = phoenix.here?.();
  if (!here || spot(here) !== place || !pool.length) {
    refresh();
    phoenix.ui.toast("Still looking up who is here. Send it again in a moment.");
    return false;
  }
  return text.replace(/@someone\b/g, () => `<@${pool[Math.floor(Math.random() * pool.length)]}>`);
});
