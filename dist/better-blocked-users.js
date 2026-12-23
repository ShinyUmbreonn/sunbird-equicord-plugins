// @description Lists everyone you blocked or ignored with a search and an unblock button: /blocked (port of Equicord's BetterBlockedUsers)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const PAGE = 15;
async function load() {
  const rows = await phoenix.stores.sql("SELECT r.k AS id, CAST(r.v AS TEXT) AS r, CAST(u.v AS TEXT) AS u FROM relationships r LEFT JOIN users u ON u.k = r.k");
  return rows.flatMap((x) => {
    const r = JSON.parse(x.r), u = x.u ? JSON.parse(x.u) : null;
    if (r.type !== 2 && !r.user_ignored) return [];
    return [{ id: x.id, name: u?.global_name || u?.username || x.id, user: u?.username ?? "", blocked: r.type === 2, since: r.since }];
  }).sort((a, b) => a.name.localeCompare(b.name));
}

async function show(query, from = 0) {
  const q = query.toLowerCase(), all = (await load()).filter((p) => !q || `${p.name} ${p.user} ${p.id}`.toLowerCase().includes(q));
  if (!all.length) return phoenix.ui.toast(query ? "Nobody you blocked matches" : "You haven't blocked anyone");
  const part = all.slice(from, from + PAGE);
  const move = (to) => { page.close(); show(query, to).catch(failed); };
  const page = phoenix.ui.openPage({ title: `Blocked and ignored people (${all.length})`, sections: [
    ...part.flatMap((p) => [
      { type: "text", title: p.name, text: [p.blocked ? "Blocked" : "Ignored", p.user, p.since && new Date(p.since).toLocaleString()].filter(Boolean).join(" · ") },
      { type: "buttons", buttons: [
        { label: "Profile", onPress: () => phoenix.ui.openUrl?.(`discord://-/users/${p.id}`) },
        { label: p.blocked ? "Unblock" : "Stop ignoring", danger: true, onPress: () => remove(p).catch(failed) },
      ] },
    ]),
    ...(all.length > PAGE ? [{ type: "buttons", buttons: [...(from ? [{ label: "Previous", onPress: () => move(from - PAGE) }] : []), ...(from + PAGE < all.length ? [{ label: "Next", onPress: () => move(from + PAGE) }] : [])] }] : []),
  ] });
}
async function remove(p) {
  if ((await phoenix.ui.choose({ title: `${p.blocked ? "Unblock" : "Stop ignoring"} ${p.name}?`, message: "They'll be able to reach you again.", options: ["Yes", "Cancel"] })) !== 0) return;
  const res = await phoenix.discord.delete(p.blocked ? `/users/@me/relationships/${p.id}` : `/users/@me/relationships/${p.id}/ignore`);
  phoenix.ui.toast(res.ok ? `${p.name} is no longer ${p.blocked ? "blocked" : "ignored"}` : `Couldn't change it (HTTP ${res.status})`);
}
const failed = (e) => phoenix.ui.toast(`Blocked people: ${e?.message ?? e}`);

phoenix.commands.register({
  name: "blocked",
  description: "Everyone you blocked or ignored",
  options: [{ name: "search", description: "Part of a name, or an id", type: "text" }],
  execute(args, ctx) { show(String(ctx.options?.search ?? args ?? "").trim()).catch(failed); },
});
