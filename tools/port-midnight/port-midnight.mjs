#!/usr/bin/env node
// Ports a "midnight" Discord theme (refact0r/midnight-discord) to a Discord Phoenix `.theme.css`.
//
//   node scripts/port-midnight.mjs --theme ~/.config/equibop/themes/midnight-tokyo-night.theme.css \
//        --midnight midnight.css --out midnight-tokyo-night.theme.css
//
// --theme    the flavor file (its option block and palette), as Vencord/Equibop loads it
// --midnight the stylesheet that file @imports (https://refact0r.github.io/midnight-discord/build/midnight.css)
//
// What it does:
//  - COLORS: reads midnight's palette, lets the flavor's palette override it, evaluates midnight's own token map
//    (`@container root style(--colors: on)`: ~500 overrides of Discord's color variables) down to plain colors, and
//    writes them as Phoenix token overrides. Tokens midnight sets to lime/magenta/etc. are its "unused" markers
//    and are skipped.
//  - LAYOUT: Midnight's panel rules are DOM selectors (`.guilds_pog62O`); Phoenix has none, so the same rules are
//    written against Phoenix's element IDs (docs/phoenix-element-ids.md), each next to the Midnight selector it
//    stands for. Spacing is fixed at midnight's `--gap`, because element rules have no calc().
//  - OPTIONS: the flavor's option block is read, and each option is reported as ported, fixed or not applicable.
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { evaluate, format, splitTop } from "./lib/css-colors.mjs";

const arg = (name) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : undefined; };
const themePath = arg("theme"), midnightPath = arg("midnight"), outPath = arg("out");
if (!themePath || !midnightPath || !outPath) { console.error("usage: port-midnight.mjs --theme <flavor.theme.css> --midnight <midnight.css> --out <file>"); process.exit(2); }

const theme = readFileSync(themePath, "utf8");
const midnight = readFileSync(midnightPath, "utf8");
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "");

/** The text inside the braces that open at `open` (the index of "{"). */
function block(text, open) {
  let depth = 0;
  for (let i = open; i < text.length; i++) {
    if (text[i] === "{") depth++;
    else if (text[i] === "}" && --depth === 0) return text.slice(open + 1, i);
  }
  return text.slice(open + 1);
}
/** `--name: value;` declarations at the top level of a block's text. */
function declarations(body) {
  const out = new Map();
  let depth = 0, cur = "";
  for (const ch of stripComments(body)) {
    if (ch === "{") depth++;
    if (ch === "}") depth--;
    if (depth === 0 && ch === ";") { const m = /^\s*(--[\w-]+)\s*:\s*([\s\S]+)$/.exec(cur); if (m) out.set(m[1], m[2].trim()); cur = ""; } else if (depth === 0) cur += ch;
    else if (depth > 0 && ch === "}") cur = "";
  }
  return out;
}
const blocksOf = (text, header) => [...text.matchAll(header)].map((m) => block(text, m.index + m[0].length - 1));

// ---- options and palette --------------------------------------------------------------------------------------
const themeBody = declarations(blocksOf(theme, /(^|\n)body\s*\{/g)[0] ?? "");
const themeRoot = new Map();
for (const b of blocksOf(theme, /(^|\n):root\s*\{/g)) for (const [k, v] of declarations(b)) themeRoot.set(k, v);

const colorsAt = midnight.indexOf("/* colors.css */");
const palette = new Map();
for (const [k, v] of declarations(block(midnight, midnight.indexOf("{", midnight.indexOf(":root", colorsAt))))) palette.set(k, v);
for (const [k, v] of themeRoot) palette.set(k, v); // the flavor comes after the @import, so it wins

// ---- midnight's token map ------------------------------------------------------------------------------------
const tokenHeader = midnight.indexOf("@container root style(--colors: on)", colorsAt);
const tokenBlock = block(midnight, midnight.indexOf("{", tokenHeader));
const tokenRule = tokenBlock.search(/body,[\s\S]*?\{/);
const tokenText = block(tokenBlock, tokenBlock.indexOf("{", tokenRule));
const raw = declarations(tokenText);

const env = new Map([...palette]);
const UNUSED = new Set(["lime", "magenta", "blue", "red", "yellow", "cyan", "pink", "orange"]); // midnight's markers for tokens it does not use
const tokens = new Map();
const report = { ported: 0, markers: 0, notColors: [] };
// Evaluate in dependency order: tokens may refer to other tokens.
for (const [k, v] of raw) env.set(k, v);
for (const [k, v] of raw) {
  if (UNUSED.has(v.replace(/!important/i, "").trim().toLowerCase())) { report.markers++; continue; }
  const c = evaluate(v, env);
  if (!c) { report.notColors.push(k); continue; }
  tokens.set(k.slice(2), format(c));
  report.ported++;
}
const tok = (name, fallback) => tokens.get(name) ?? fallback;
const px = (name, fallback) => (themeBody.get(name) ?? fallback);

// ---- the theme name, from the flavor's header -----------------------------------------------------------------
const meta = (tag) => new RegExp(`@${tag}\\s+(.+)`).exec(theme)?.[1]?.trim();
const name = meta("name") ?? "midnight";
const title = name.replace(/\b\w/g, (c) => c.toUpperCase());
const gap = px("--gap", "12px"), borderThickness = px("--border-thickness", "1px");

// ---- the aliases Phoenix derives the rest of its tokens from -------------------------------------------------
const alias = {
  "bg-primary": tok("background-base-low", "#1a1b26"),
  "bg-secondary": tok("background-base-lower", "#1a1b26"),
  "bg-tertiary": tok("app-frame-background", "#16161d"),
  "bg-elevated": tok("background-surface-high", "#16161d"),
  "text-normal": tok("text-default", "#a9b1d6"),
  "text-muted": tok("channels-default", "#717aa2"),
  "ui-border-color": tok("border-subtle", "rgba(0, 0, 0, 0.3)"),
};

// Midnight colors switches with rules of its own rather than with Discord's variables: --bg-3 off, --accent-3 on, the knob --bg-4
const own = (name, fallback) => { const c = evaluate(`var(${name})`, env); return c ? format(c) : fallback; };
for (const s of ["default", "hover"]) {
  tokens.set(`switch-background-${s}`, own("--bg-3", "#16161d"));
  tokens.set(`switch-background-selected-${s}`, own("--accent-3", "#648fed"));
}
tokens.set("switch-thumb-background-selected-default", own("--bg-4", "#1a1b26"));

const tokenLines = [...tokens].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `    --${k}: ${v};`).join("\n");
const card = tok("background-base-lower", "#1a1b26"), frame = tok("app-frame-background", "#16161d"), edge = tok("border-subtle", "rgba(0, 0, 0, 0.3)");

// ---- the home button: --custom-dms-icon, --dms-icon-svg-url, --dms-icon-svg-size and the two colors -------------
// Midnight masks an SVG over the button: a box 65% of it, the SVG at --dms-icon-svg-size of that. Element rules take
// no image, but they do take text in a font the theme brings, so the SVG becomes a font of one glyph (lib/icon-font.py,
// which needs python3 with fontTools), written to fonts/ beside the theme.
const dms = themeBody.get("--custom-dms-icon") ?? "custom";
const iconColor = (name, fallback) => { const c = evaluate(themeBody.get(name) ?? fallback, env); return c ? format(c) : "#ffffff"; };
const FACE = 40; // the home button's px at 100% zoom, measured: an added box takes left/top but no margin, so this places them
// the button as it is outside the DMs: background-mod-subtle over the card
const faceColor = (() => {
  const top = evaluate(tok("background-mod-subtle", "rgba(82, 93, 128, 0.125)"), env), under = evaluate(card, env);
  return format([0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1));
})();
const hoverColor = tok("background-brand", "#78a0f7");
let homeButton = "";
const iconReport = { note: "ported" };
if (dms === "custom") {
  const url = /url\(\s*['"]?([^'")]+)['"]?\s*\)/.exec(themeBody.get("--dms-icon-svg-url") ?? "")?.[1];
  const size = Number.parseFloat(themeBody.get("--dms-icon-svg-size") ?? "90%") / 100;
  const fontPath = join(dirname(outPath), "fonts/MidnightIcons.ttf");
  let why = "";
  try {
    const svg = arg("icon-svg") ? readFileSync(arg("icon-svg"), "utf8") : url && /^https:/.test(url) ? await (await fetch(url)).text() : "";
    const tmp = mkdtempSync(join(tmpdir(), "midnight-icon-"));
    writeFileSync(join(tmp, "icon.svg"), svg);
    mkdirSync(dirname(fontPath), { recursive: true });
    const run = spawnSync("python3", [fileURLToPath(new URL("./lib/icon-font.py", import.meta.url)), join(tmp, "icon.svg"), fontPath], { encoding: "utf8" });
    rmSync(tmp, { recursive: true });
    if (run.status !== 0) why = run.stderr?.trim().split("\n").pop() || "python3 did not run";
  } catch (e) { why = e.message.split("\n")[0]; }
  if (!why) {
    // hovered or selected, midnight also shrinks the icon
    const scale = Number(/\.selected_[\w-]+ > \.childWrapper_[\w-]+::before\s*\{[^}]*?scale\(([\d.]+)\)/.exec(midnight)?.[1] ?? 1);
    const px = FACE * 0.65 * size, n = (v) => `${Math.round(v * 100) / 100}px`;
    const glyph = (size, color) => `font-family: "Midnight Icons"; font-size: ${n(size)}; line-height: ${FACE}px; padding-left: ${n((FACE - size) / 2)}; color: ${color};`;
    homeButton = `/* --custom-dms-icon: custom: ${url ?? "the icon"}, as the one glyph of a font (65% box, --dms-icon-svg-size ${themeBody.get("--dms-icon-svg-size")}).
   Only a container with an ID takes :hover, and it reaches nothing inside it. So #home draws the button as it is, and
   #home-face over it is the hovered one, there but clear until it is hovered. Phoenix cannot tell the selected state, and the
   turn midnight gives the icon has no counterpart in element rules. Font Awesome Free 5, CC BY 4.0 */
@font-face { font-family: "Midnight Icons"; src: url("fonts/MidnightIcons.ttf"); }
#home::before { content: "☾"; position: absolute; left: 16px; top: 0; width: ${FACE}px; height: ${FACE}px; border-radius: 14px; background: ${faceColor}; ${glyph(px, iconColor("--dms-icon-color-before", "var(--icon-subtle)"))} }
#home-face { background: ${hoverColor}; border-radius: 14px; opacity: 0; }
#home-face:hover { background: ${hoverColor}; opacity: 1; }
#home-face svg { display: none; }
#home-face > div { opacity: 0; } /* builds that paint the logo with Mana's own icon element, which the svg rule misses */
#home-face::before { content: "☾"; position: absolute; left: 0; top: 0; width: ${FACE}px; height: ${FACE}px; ${glyph(px * scale, iconColor("--dms-icon-color-after", "var(--white)"))} }
`;
    iconReport.note = `ported (a one-glyph font, ${px.toFixed(1)}px, ${(px * scale).toFixed(1)}px hovered)`;
  } else {
    console.error(`home icon not drawn (${why}): the button keeps an empty accent face`);
    homeButton = `/* --custom-dms-icon: custom: not drawn (${why}) */\n#home-face { background: ${faceColor}; border-radius: 14px; }\n#home-face svg { display: none; }\n`;
    iconReport.note = `not ported (${why})`;
  }
} else if (dms === "hide") {
  homeButton = "/* --custom-dms-icon: hide */\n#home-face svg { display: none; }\n";
}

const css = `/**
 * @name ${title}
 * @description ${title}, ported from refact0r's midnight for Discord Phoenix: midnight's own color map, its floating-panel layout and its Figtree font. Generated by scripts/port-midnight.mjs from the flavor file and midnight.css. The web-page-only options (blur, background image, custom window controls, animations) have no Phoenix equivalent.
 * @author refact0r (theme), ported for Sunbird
 * @version ${meta("version") ?? "1.0.0"}
 * @source ${meta("source") ?? "https://github.com/refact0r/midnight-discord"}
 * @mode dark
 * @param round select 16px|8px|12px|24px|0px Corner roundness (midnight's --radius-lg)
 * @param borders select ${borderThickness}|0px|2px Panel border thickness (midnight's --border-thickness)
 * @param topbar select ${gap}|32px Top bar height (midnight's --top-bar-height is the gap; use 32px with the buttons switch for Phoenix's own bar)
 * @param stockbar switch off Show Phoenix's title bar buttons (back, forward, title, inbox, help)
 */

:root {
    /* what Phoenix derives its other colors from, set from midnight's own tokens */
${Object.entries(alias).map(([k, v]) => `    --${k}: ${v};`).join("\n")}

    /* midnight's token map (@container root style(--colors: on)), evaluated against this flavor's palette:
       ${report.ported} tokens; ${report.markers} that midnight marks unused with lime/magenta/etc. are left out */
${tokenLines}
}

/* font: midnight's Figtree (--font: 'figtree'), standing in for Discord's main font. OFL, fonts/OFL.txt */
@font-face { font-family: "Figtree"; src: url("fonts/Figtree-Regular.ttf"); }
@font-face { font-family: "Figtree"; src: url("fonts/Figtree-Medium.ttf"); }
@font-face { font-family: "Figtree"; src: url("fonts/Figtree-SemiBold.ttf"); }
@font-face { font-family: "Figtree"; src: url("fonts/Figtree-Bold.ttf"); }
@font-face { font-family: "gg sans"; src: local("Figtree"); }

/* layout ------------------------------------------------------------------------------------------------------
   midnight's "panel separation" gives every panel a card: background-base-lower, radius-lg and a ${borderThickness} border-subtle
   border, with --gap (${gap}) between cards. Phoenix's IDs are in docs/phoenix-element-ids.md. */

/* top bar: --top-bar-height is the gap, and --top-bar-button-position: titlebar hides back/forward, the title and the help link.
   Midnight moves the inbox button into the chat titlebar; Phoenix clips it inside its bar, so the inbox comes back with
   the buttons switch. */
#app-title { height: var(--param-topbar); }
#title-bar #app-title, #nav-back, #nav-forward, #inbox, #bug-reporter { opacity: var(--param-stockbar); }

/* panel separation: .guilds (server list), .sidebarList (channel list), .panels (user panel), the chat titlebar, .chatContent,
   the member list, the friends titlebar and columns, the dm user panel, search results */
#rail-nav, #sidebar-nav, #user-panels, #channel-header, #thread-header, #chat-pane, #friends-header, #friends-tab-panel, #member-list-aside, #search-results-panel {
    background: ${card};
    border: var(--param-borders) solid ${edge};
    border-radius: var(--param-round);
}
#profile-theme { border: var(--param-borders) solid ${edge}; border-radius: var(--param-round); } /* .outer: the dm user panel */

/* .sidebar { margin: 0 gap gap gap }, .guilds { margin-right: gap }: the server list, then the channel list above the user card.
   --small-user-panel: on makes the user card as wide as the channel list and the server list full height beside it. */
/* .app's own background shows in the gaps: --app-frame-background */
#app-body, #app-title { background: ${frame}; }
/* the containers behind the chat and the side panels paint background-base-lower, the cards' color, so the gaps there would not
   show. The tint only recolors what Discord painted: a background would also cover the end of the server list */
#app-body > div:not([id]), #app-body > div > div:not([id]), #app-body > div > div > div:not([id]) { background-tint: ${frame}; border-width: 0; }
#app-body { border-width: 0; }
#channel-sidebar-resize { opacity: 0; } /* its line; it still drags */
:root { --app-frame-border: transparent; } /* the outline around everything beside the server list, which midnight has not */
/* the list is 72px with centered icons, so 8px leaves them where midnight's are. Discord ends the box
   it is in where the user card starts, which is higher in a call or a stream; that box has no ID, but its layout node takes a
   height. The rule reaches the boxes beside it too, and those share the window with a notice bar at times, so they have to be able to
   shrink: a min-height pushes their end out of the window. The list then shrinks to leave its margin */
#app-body > node { height: 100%; min-height: 0; flex-shrink: 1; }
#rail-nav { margin: 0 0 ${gap} 8px; height: 100%; min-height: 0; flex-shrink: 1; padding-top: ${gap}; }
/* the fades at the list's ends are square boxes, wider than the card */
#rail-nav { overflow: hidden; }
#rail, #rail-list { border-radius: var(--param-round); overflow: hidden; }
/* shrinks by its left margin, or its right border ends up under the resize handle */
#sidebar-nav { margin: 0 0 ${gap} 16px; width: auto; min-width: 0; min-height: 0; flex-shrink: 1; height: 100%; }
/* the server banner: round like the card's top, and as wide as the card, which is 16px less than Discord made it. The name on it
   is --white, which midnight makes dark for text on the accent color, so it takes the color it has with no banner */
#sidebar-nav { overflow: hidden; }
#guild-banner, #guild-banner-hover, #guild-header-row { border-top-left-radius: var(--param-round); border-top-right-radius: var(--param-round); overflow: hidden; margin-right: 16px; }
#guild-header::text { color: ${tok("text-strong", "#c0caf5")}; }
#guild-header::icon, #guild-header-invite::icon { color: ${tok("text-strong", "#c0caf5")}; }
#guild-header-name-shadow, #guild-header-chevron-shadow, #guild-header-badge-shadow, #guild-header-invite-shadow { opacity: 0; }
/* the box the user card is in lies over the end of the server list and takes its clicks, so it starts after the list. It has an
   ID with "user" in it. It follows the channel list as that is dragged wider */
#app-body > div > #*user* { left: 82px; right: 0; width: auto; background: ${own("--bg-3", "#16161d")}; }
/* the channel list runs on behind the user card, and Discord ends what is in it where that box starts, however tall the card is. So
   the gap between them is in the box: its color, and a margin over the card */
#user-panels { margin: ${gap} 0 4px 7px; width: auto; }
/* that end is a straight cut, so its round corners are drawn over it from the card: a ring in the gap's color, then the border's line.
   A ring's inner corner is its outer one less its width and there is no calc(), so this is 16px whatever the roundness setting */
#user-panels::before { content: ""; position: absolute; left: -9px; right: -9px; top: -53px; height: 48px; border: 8px solid ${own("--bg-3", "#16161d")}; border-top-width: 0; border-radius: 0 0 24px 24px; }
#user-panels::after { content: ""; position: absolute; left: -1px; right: -1px; top: -53px; height: 40px; border: var(--param-borders) solid ${edge}; border-top-width: 0; border-radius: 0 0 16px 16px; }

/* .subtitleContainer { margin-bottom: gap }, the chat beside the channel list, the member list { margin-left: gap } */
#channel-header { margin: 0 ${gap}; }
#chat-pane { margin: ${gap}; height: auto; min-height: 0; flex-shrink: 1; } /* an open thread has one too, as tall as its panel, so its margins took its end out of the window */
/* the bar for a notice, above everything but the server list: midnight's .notice is 40px, round, with a gap after it and to its right.
   The outer box keeps the gaps and the one in it is the bar. The button is Discord's own filled one, as midnight leaves it */
#app-body > div > #*notice* { height: 52px; padding: 0 14px ${gap} 18px; background: transparent; }
#app-body > div > #*notice* > * > div { height: 40px; border-radius: 8px; }
#voice-conflict-reconnect { background: #dddfef; border-width: 0; border-radius: 8px; height: 32px; padding: 0 12px; }
#voice-conflict-reconnect::box, #voice-conflict > *::box, #voice-conflict > * > *::box { border-width: 0; border-radius: 8px; }
/* an open thread is two cards as the channel beside it is, a header and a chat. The gap between them is wider than
   midnight's: Phoenix cuts off what a negative margin moves into it */
#thread-pane { background: ${own("--bg-3", "#16161d")}; border-width: 0; }
#thread-header { margin: 0 ${gap} 0 0; }
#thread-pane #chat-pane { margin: ${gap} ${gap} ${gap} 0; }
#friends-main { margin: 0 ${gap} ${gap}; }
#friends-header { margin-bottom: ${gap}; }
#member-list-aside, #dm-profile-aside, #search-results-panel { margin: ${gap} ${gap} ${gap} 0; }
#member-list-aside { width: 253px; height: 97%; } /* its right and bottom margins do nothing, so its size makes the gaps */

${homeButton.trimEnd()}

/* the number on a server's ping badge: Phoenix paints it white whatever --badge-notification-text says. Midnight's is --bg-3 */
#guild #* > * > div, #udm #* > * > div { color: ${own("--bg-3", "#16161d")}; }

/* the friends page. With midnight's gaps it ran past the window's edge, so it fits its space. Its header is a card of its own, as
   midnight's is. #el* is that header (its ID starts so; #friends-header is not on its path): the tabs keep their 8px corners, and
   the dot before them is lost with corners larger than it is */
#friends-main { width: auto; min-width: 0; flex-shrink: 1; }
#friends-main, #friends-main > div { background: ${own("--bg-3", "#16161d")}; }
#friends-main > div { margin-top: 12px; }
#friends-main > #el*::box { border-radius: var(--param-round); border-width: var(--param-borders); border-color: rgba(0, 0, 0, 0.3); }
#friends-main > #el* > *::box { border-radius: 2px; border-width: 0; }
#friends-main > #el* > * > * > * > *::box { border-radius: 8px; }
/* Phoenix draws a white scrollbar under the tabs when they don't fit, and at times when they do, and no rule reaches it. So the box
   they scroll in is taller than the header and the bar at its end is under the list below. The bar takes room only while it is there,
   so nothing may be centered in that box: it starts at the top, and the offsets put the title, icon, dot and tabs on one line. The
   icon and the tabs are a box in a box, which take an offset twice */
#friends-main > #el* > div { height: 80px; align-self: flex-start; align-items: flex-start; padding-top: 8px; }
#friends-main > #el* > div > * > node { margin-top: 24px; top: -18px; }
#friends-main > #el* > div > * > * > node { top: -6px; }
#friends-main > #el* > * > * > * > * > div { padding: 0 6px; position: relative; top: 6px; }

/* names in the DM list, and Nitro, Shop and Quests above it: midnight's --text-4, where Phoenix uses --text-muted. Rules cannot tell
   the open DM, so its name is this color too. The NEW tag keeps its own. Message Requests has no ID of its own and stays muted */
#dm-list #dm > div { color: ${own("--text-4", "#717aa2")}; }
#dm-list #dm-nitro-row, #dm-list #dm-* > * > * > div { color: ${own("--text-4", "#717aa2")}; }
#dm-list #dm-* > * > * > * > * > * > div { color: ${own("--bg-3", "#16161d")}; }
#dm-list #*quest*::text { color: ${own("--text-4", "#717aa2")}; }

/* a call in a DM: midnight's .callContainer is one black card with the titlebar on it. Phoenix gives that bar greys of its own;
   midnight's icons are --text-4. The search box's fill is out of reach, so its outline takes the fill's color */
#dm-call-player-content { margin: 0 12px; width: auto; border: var(--param-borders) solid ${edge}; border-radius: var(--param-round); overflow: hidden; }
#dm-call-player-content #channel-header { background: #000000; border-width: 0; margin: 0; }
#dm-call-player-content #channel-header::box { border-color: ${own("--bg-3", "#16161d")}; }
#dm-call-player-content #channel-header::icon { color: ${own("--text-4", "#717aa2")}; }

/* user settings. Midnight's sidebar is --bg-3 with its search box in --bg-4, its rows --text-4 and the open one --text-3. Phoenix
   draws rows, the links under the open row and the group headings all in --text-muted, so the rows are picked by their place:
   only the open row is wrapped in a div of its own */
#user-settings-sidebar-landmark { background: ${own("--bg-3", "#16161d")}; }
#user-settings-sidebar-landmark > div > div:nth-child(2) > * > * > div { background: ${own("--bg-4", "#1a1b26")}; }
#user-settings-sidebar-landmark #*-list-item > * > * > div { color: ${own("--text-4", "#717aa2")}; }
#user-settings-sidebar-landmark #*-list-item > * > * > div svg, #user-settings-sidebar-landmark #*-list-item > * > * > * svg { color: ${own("--text-4", "#717aa2")}; }
#user-settings-sidebar-landmark #*-list-item > div:first-child > * > * > div { color: ${own("--text-3", "#a9b1d6")}; }
#user-settings-sidebar-landmark #*-list-item > div:first-child > * svg { color: ${own("--text-3", "#a9b1d6")}; }
`;

writeFileSync(outPath, css);

// ---- the option report ---------------------------------------------------------------------------------------
const status = (opt, how) => console.log(`  ${opt.padEnd(30)} ${(themeBody.get(opt) ?? "").slice(0, 22).padEnd(22)} ${how}`);
console.log(`${name}: ${report.ported} tokens ported, ${report.markers} unused markers skipped, ${report.notColors.length} not colors (${report.notColors.slice(0, 6).join(", ")}${report.notColors.length > 6 ? ", ..." : ""})`);
console.log("options in the flavor file:");
for (const [k] of themeBody) {
  const how = {
    "--font": "ported (Figtree, four weights)", "--code-font": "unchanged (default)", "--gap": `ported, fixed at ${gap} (no calc() in element rules)`,
    "--divider-thickness": "not ported (message dividers have no element IDs yet)", "--border-thickness": "ported (borders setting)",
    "--animations": "not applicable (CSS transitions)", "--list-item-transition": "not applicable", "--dms-icon-svg-transition": "not applicable", "--border-hover-transition": "not applicable",
    "--top-bar-height": "ported (the gap)", "--top-bar-button-position": "ported (titlebar mode; the inbox needs the buttons switch)", "--top-bar-title-position": "not applicable (title hidden)", "--subtle-top-bar-title": "not applicable",
    "--custom-window-controls": "not applicable (Phoenix draws none)", "--window-control-size": "not applicable",
    "--custom-dms-icon": iconReport.note, "--dms-icon-svg-url": iconReport.note, "--dms-icon-svg-size": iconReport.note, "--dms-icon-color-before": "ported (the icon color)", "--dms-icon-color-after": "ported for hover (Phoenix cannot tell selected)",
    "--custom-dms-background": "off in the flavor", "--dms-background-image-url": "off in the flavor", "--dms-background-image-size": "off in the flavor", "--dms-background-color": "off in the flavor",
    "--background-image": "off in the flavor", "--background-image-url": "off in the flavor", "--transparency-tweaks": "off in the flavor", "--remove-bg-layer": "off in the flavor", "--panel-blur": "off in the flavor",
    "--blur-amount": "off in the flavor", "--bg-floating": "off in the flavor", "--custom-chatbar": "off in the flavor", "--chatbar-height": "off in the flavor", "--small-user-panel": "ported (the layout)",
  }[k] ?? "not mapped";
  status(k, how);
}
