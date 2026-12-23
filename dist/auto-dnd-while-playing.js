// @description Sets your status to Do Not Disturb while you play a game and puts it back afterwards (port of Equicord's AutoDNDWhilePlaying)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions gateway discord

const S = phoenix.settings.define({
  status: { type: "select", title: "Status while playing", options: [{ value: "dnd", label: "Do Not Disturb" }, { value: "idle", label: "Idle" }, { value: "invisible", label: "Invisible" }] },
  skipInvisible: { type: "switch", title: "Leave Invisible alone", default: true },
});
const PLAYING = 0;
let busy = false;

async function set(status) {
  const res = await phoenix.discord.patch("/users/@me/settings", { status });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}
async function change(playing) {
  const before = phoenix.storage.get("before"); // set while the status is this plugin's doing
  if (playing === !!before || busy) return;
  busy = true;
  try {
    if (playing) {
      const res = await phoenix.discord.get("/users/@me/settings");
      const now = res.ok ? res.json().status : null;
      if (!now || now === S.status || (now === "invisible" && S.skipInvisible)) return;
      await set(S.status);
      phoenix.storage.set("before", { was: now, set: S.status });
    } else {
      const res = await phoenix.discord.get("/users/@me/settings");
      phoenix.storage.delete("before");
      // Only undone if you haven't picked another status meanwhile.
      if (res.ok && res.json().status === before.set) await set(before.was);
    }
  } catch (e) { phoenix.log.warn(`AutoDNDWhilePlaying: ${e?.message ?? e}`); } finally { busy = false; }
}

let turn = 0;
const sig = phoenix.gateway.sessionsReplace;
if (!sig) phoenix.log.warn("AutoDNDWhilePlaying: this Discord build doesn't report your activity");
else phoenix.on(sig, (all) => {
  const playing = (Array.isArray(all) ? all : all?.sessions ?? []).some((s) => (s.activities ?? []).some((a) => a.type === PLAYING));
  const mine = ++turn;
  // A game that restarts, or a launcher closing, shouldn't flip the status back and forth.
  phoenix.sleep(playing ? 1500 : 6000).then(() => { if (mine === turn) change(playing); });
});
