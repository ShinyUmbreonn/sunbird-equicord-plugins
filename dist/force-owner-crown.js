// @description Puts a crown next to the server owner in the member list, in servers of any size (port of Equicord's ForceOwnerCrown)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway
// @platform desktop

const CROWN = '<svg viewBox="0 0 24 24"><path d="M5 18a1 1 0 0 0-1 1 3 3 0 0 0 3 3h10a3 3 0 0 0 3-3 1 1 0 0 0-1-1H5ZM3.04 7.76a1 1 0 0 0-1.52 1.15l2.25 6.42a1 1 0 0 0 .94.67h14.55a1 1 0 0 0 .95-.71l1.94-6.45a1 1 0 0 0-1.55-1.1l-4.11 3-3.55-5.33.82-.82a.83.83 0 0 0 0-1.18l-1.17-1.17a.83.83 0 0 0-1.18 0l-1.17 1.17a.83.83 0 0 0 0 1.18l.82.82-3.61 5.42-4.41-3.07Z"/></svg>';
const GOLD = 0xfff0b232;
let guild = null, owner = null, alive = true;

const crown = phoenix.ui.addMemberDecoration?.({ render: ({ userId }) => (userId === owner ? { text: "♛", color: GOLD, icons: [{ svg: CROWN, color: GOLD }] } : null) });

// What is drawn for a person is kept until it is asked to change, so the old owner and the new one are redrawn on each move.
async function follow() {
  const now = phoenix.here?.()?.guildId ?? null;
  if (now === guild) return;
  guild = now;
  const [row] = now ? await phoenix.stores.sql("SELECT json_extract(CAST(v AS TEXT), '$.properties.owner_id') AS owner FROM guilds WHERE k = ?", now) : [];
  if (guild !== now) return;
  const before = owner;
  owner = row?.owner ?? null;
  for (const id of new Set([before, owner])) if (id) crown.update?.(id);
}
if (!crown || !phoenix.here) phoenix.log.warn("ForceOwnerCrown: this Sunbird is too old for it");
else (async () => { while (alive) { await follow().catch(() => {}); await phoenix.sleep(1000); } })();
phoenix.onUnload(() => { alive = false; });
