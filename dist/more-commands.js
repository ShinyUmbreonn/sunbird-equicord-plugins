// @description Fun and useful text commands: /choose, /rolldice, /flipcoin, /ask, /randomnumber, /transform, /wordcount, /countdown, /lenny, /mock, /slap, /freaky, /morse, /uwuify, /echo (the offline commands of Equicord's MoreCommands)
// @version 1.0.0
// @author sunbird-equicord-ports

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const int = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const cmd = (name, description, options, execute) => phoenix.commands.register({ name, description, options, execute });
const text = (name, description, required = true) => ({ name, description, type: "text", required });

cmd("choose", "Pick one of several comma-separated options", [text("choices", "Comma-separated choices")], (a) => {
  const choices = a.split(",").map((c) => c.trim()).filter(Boolean);
  return choices.length ? `> I choose **${pick(choices)}**` : undefined;
});

cmd("rolldice", "Roll dice: 2d6, d20 or just a number of sides", [text("dice", "e.g. 2d6", false)], (a) => {
  const m = /^(\d{0,2})d?(\d{1,4})$/i.exec(a.trim() || "6");
  if (!m) return "> Use a format like `2d6` or `d20`.";
  const count = Math.min(Number(m[1] || 1), 50), sides = Math.max(Number(m[2]), 2);
  const rolls = Array.from({ length: count }, () => int(1, sides));
  const total = rolls.reduce((x, y) => x + y, 0);
  return `> 🎲 ${count}d${sides}: ${rolls.join(", ")}${count > 1 ? ` = **${total}**` : ""}`;
});

cmd("flipcoin", "Flip a coin", [], () => `> 🪙 ${pick(["Heads", "Tails"])}`);

const BALL = [
  "It is certain.", "It is decidedly so.", "Without a doubt.", "Yes, definitely.", "You may rely on it.",
  "As I see it, yes.", "Most likely.", "Outlook good.", "Yes.", "Signs point to yes.",
  "Reply hazy, try again.", "Ask again later.", "Better not tell you now.", "Cannot predict now.",
  "Concentrate and ask again.", "Don't count on it.", "My reply is no.", "My sources say no.",
  "Outlook not so good.", "Very doubtful.",
];
cmd("ask", "Ask the magic 8-ball", [text("question", "Your question")], (a) => `> 🎱 **${a.trim()}**\n> ${pick(BALL)}`);

cmd("randomnumber", "A random whole number", [text("range", "min max (defaults to 1 100)", false)], (a) => {
  const [lo = 1, hi = 100] = a.trim().split(/[\s,-]+/).filter(Boolean).map(Number);
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) return "> Give me two numbers.";
  return `> 🔢 ${int(Math.min(lo, hi), Math.max(lo, hi))}`;
});

const TRANSFORMS = {
  upper: (s) => s.toUpperCase(),
  lower: (s) => s.toLowerCase(),
  title: (s) => s.replace(/\p{L}[\p{L}']*/gu, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase()),
  reverse: (s) => Array.from(s).reverse().join(""),
  spaced: (s) => Array.from(s).join(" "),
  clap: (s) => s.trim().split(/\s+/).join(" 👏 "),
};
cmd(
  "transform",
  "Change the case or shape of some text",
  [
    { name: "mode", description: "How to change it", type: "text", required: true, choices: Object.keys(TRANSFORMS).map((k) => ({ name: k, value: k })) },
    text("text", "The text"),
  ],
  (a) => {
    const [mode, ...rest] = a.trim().split(/\s+/);
    const fn = TRANSFORMS[mode];
    return fn && rest.length ? fn(rest.join(" ")) : `> Modes: ${Object.keys(TRANSFORMS).join(", ")}`;
  },
);

cmd("wordcount", "Count the words and characters of some text", [text("text", "The text")], (a, ctx) => {
  const t = a.trim();
  ctx.reply(`**${t ? t.split(/\s+/).length : 0}** words, **${Array.from(t).length}** characters.`);
});

cmd("countdown", "A live countdown to a moment: 90m, 2h30m, 3d", [text("time", "Duration like 90m or 2h30m")], (a, ctx) => {
  const unit = { s: 1, m: 60, h: 3600, d: 86400, w: 604800 };
  let secs = 0, any = false;
  for (const [, n, u] of a.toLowerCase().matchAll(/(\d+(?:\.\d+)?)\s*([smhdw])/g)) { secs += Number(n) * unit[u]; any = true; }
  if (!any || secs <= 0) return void ctx.reply("Use something like `90m`, `2h30m` or `3d`.");
  return `> ⏳ <t:${Math.round(Date.now() / 1000 + secs)}:R>`;
});

cmd("lenny", "Append ( ͡° ͜ʖ ͡°) to your text", [text("text", "Your text", false)], (a) => `${a.trim()} ( ͡° ͜ʖ ͡°)`.trim());
cmd("echo", "Show yourself some text, only you see it", [text("text", "The text")], (a, ctx) => void ctx.reply(a));
cmd("mock", "mOcK sOmE tExT", [text("text", "The text")], (a) =>
  Array.from(a).map((c, i) => (i % 2 ? c.toUpperCase() : c.toLowerCase())).join(""));
cmd("slap", "Slap someone with a random object", [{ name: "who", description: "Who to slap", type: "user", required: true }], (a) => {
  const target = /^\d+$/.test(a.trim()) ? `<@${a.trim()}>` : a.trim();
  return `*slaps ${target} with ${pick(["a large trout", "a wet noodle", "a rubber duck", "a pillow", "a baguette", "a rolled-up newspaper"])}*`;
});

const FANCY = Object.fromEntries(
  Array.from("qwertyuiopasdfghjklzxcvbnm").flatMap((c, i) => {
    const lower = Array.from("𝓺𝔀𝓮𝓻𝓽𝔂𝓾𝓲𝓸𝓹𝓪𝓼𝓭𝓯𝓰𝓱𝓳𝓴𝓵𝔃𝔁𝓬𝓿𝓫𝓷𝓶")[i];
    const upper = Array.from("𝓠𝓦𝓔𝓡𝓣𝓨𝓤𝓘𝓞𝓟𝓐𝓢𝓓𝓕𝓖𝓗𝓙𝓚𝓛𝓩𝓧𝓒𝓥𝓑𝓝𝓜")[i];
    return [[c, lower], [c.toUpperCase(), upper]];
  }),
);
cmd("freaky", "Make text look 𝓯𝓻𝓮𝓪𝓴𝔂", [text("text", "The text", false)], (a) =>
  Array.from(a.trim() || "freaky").map((c) => FANCY[c] ?? c).join("") + (Math.random() < 0.25 ? " 👅" : " ❤️"));

const MORSE = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..",
  M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
  Y: "-.--", Z: "--..", 0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...",
  8: "---..", 9: "----.", " ": "/",
};
const UNMORSE = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));
cmd("morse", "Convert text to Morse code, or Morse code back to text", [text("text", "Text or Morse")], (a) => {
  const t = a.trim();
  if (/^[.\-/\s]+$/.test(t)) return t.split(" ").map((c) => UNMORSE[c] ?? "").join("").toLowerCase();
  return Array.from(t.toUpperCase()).map((c) => MORSE[c] ?? "").filter(Boolean).join(" ");
});

cmd("uwuify", "Make text uwu", [text("text", "The text")], (a) =>
  a.split(/(\s+)/).map((w) => (/^\s*$/.test(w) || w.startsWith("http") ? w : w.replace(/n(?=[aeo])/gi, "ny").replace(/[lr]/g, "w").replace(/[LR]/g, "W"))).join("") +
  ` ${pick(["uwu", "owo", ">w<", "^w^", "(・`ω´・)"])}`);
