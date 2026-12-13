// @description /time 24m, /time in 2 hours, /time UTC+2 15:00 or /time Europe/Berlin 15:00 R sends a Discord timestamp for that moment (port of Equicord's BetterTimeMention)
// @version 1.0.0
// @author sunbird-equicord-ports

const FORMATS = new Set(["t", "T", "d", "D", "f", "F", "R"]);
const SECS = { s: 1, m: 60, h: 3600, d: 86400, w: 604800 };
const UNIT = "seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|wks?|w";
const DURATION = new RegExp(`^(?:in\\s+)?([+-])?\\s*((?:\\d+(?:\\.\\d+)?\\s*(?:${UNIT})\\s*)+)$`, "i");
const PART = new RegExp(`(\\d+(?:\\.\\d+)?)\\s*(${UNIT})`, "gi");
const TIME = String.raw`(\d{1,2}):?(\d{2})?\s*(am|pm)?`;
const ZONE = String.raw`(?:(?:utc|gmt)\s*(?:([+-])(1[0-4]|0?\d)(?::?([0-5]\d))?)?|([a-z_]+(?:\/[a-z0-9_+-]+)+))`;
const ZONED = [new RegExp(`^${ZONE}\\s*${TIME}$`, "i"), new RegExp(`^${TIME}\\s*${ZONE}$`, "i")];

function ianaOffset(zone, ms) {
  const name = new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "longOffset" })
    .formatToParts(ms).find((p) => p.type === "timeZoneName")?.value ?? "";
  const m = /([+-])(\d{2}):(\d{2})/.exec(name);
  return m ? (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) : 0;
}

// Returns epoch ms, or null.
function parse(query, now = Date.now()) {
  const d = DURATION.exec(query);
  if (d) {
    let secs = 0;
    for (const [, n, u] of d[2].matchAll(PART)) secs += Number(n) * SECS[u[0].toLowerCase()];
    return now + (d[1] === "-" ? -1 : 1) * secs * 1000;
  }
  for (let i = 0; i < 2; i++) {
    const m = ZONED[i].exec(query);
    if (!m) continue;
    // Group order: zone first (sign, hh, mm, iana) then time (h, m, ampm); or the other way round.
    const [sign, oh, om, iana, h, mi, ap] = i === 0
      ? [m[1], m[2], m[3], m[4], m[5], m[6], m[7]]
      : [m[4], m[5], m[6], m[7], m[1], m[2], m[3]];
    let hour = Number(h);
    const minute = Number(mi ?? 0);
    const mer = ap?.toLowerCase();
    if (minute > 59 || (mer ? hour < 1 || hour > 12 : hour > 23)) return null;
    if (mer) hour = (hour % 12) + (mer === "pm" ? 12 : 0);
    let offset;
    try {
      offset = iana ? ianaOffset(iana, now) : (sign === "-" ? -1 : 1) * (Number(oh ?? 0) * 60 + Number(om ?? 0));
    } catch {
      return null;
    }
    const zn = new Date(now + offset * 60000);
    const today = Date.UTC(zn.getUTCFullYear(), zn.getUTCMonth(), zn.getUTCDate(), hour, minute) - offset * 60000;
    return today < now ? today + 86400000 : today;
  }
  return null;
}

phoenix.commands.register({
  name: "time",
  description: "Send a timestamp for a duration (2h) or a zoned time (UTC+2 15:00, Europe/Berlin 3pm)",
  options: [{ name: "when", description: "e.g. 24m · in 2 hours · UTC+2 15:00 · Europe/Berlin 15:00 R", type: "text", required: true }],
  execute(args, ctx) {
    let q = args.trim();
    let fmt = "f";
    const last = q.split(/\s+/).pop();
    if (q.includes(" ") && FORMATS.has(last)) { fmt = last; q = q.slice(0, q.length - last.length).trim(); }
    else if (/^(?:in\s+)?[+-]?\s*\d+(?:\.\d+)?\s*(?:[a-z]+)$/i.test(q)) fmt = "R";
    const at = q.length > 64 ? null : parse(q);
    if (at === null || !Number.isFinite(at)) return void ctx.reply("I couldn't read that time. Try `24m`, `in 2 hours`, `UTC+2 15:00` or `Europe/Berlin 15:00`.");
    return `<t:${Math.round(at / 1000)}:${fmt}>`;
  },
});
