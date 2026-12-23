// @description Define your own slash commands that send canned text or reply only to you, one "name = response" per line in the plugin's settings (port of Equicord's CustomCommands)
// @version 1.1.0
// @author sunbird-equicord-ports

const S = phoenix.settings.define({
  commands: { type: "text", multiline: true, title: "Commands", description: "One per line: name = response. Start the response with ~ to show it only to you. {args} is what you typed after the name, {date} and {time} are now, {random:a|b|c} picks one. /tag adds more without opening settings.", default: "shrug = ¯\\_(ツ)_/¯\nnote = ~Remember to drink water", onChange: () => register() },
});

let removers = [];
const NAME = /^[a-z0-9_-]{1,32}$/;
const own = () => phoenix.storage.get("commands") ?? {}; // name -> response

function parse(source) {
  const out = {};
  for (const line of String(source ?? "").split("\n")) {
    const eq = line.indexOf("="), name = line.slice(0, eq).trim().toLowerCase(), response = line.slice(eq + 1).trim();
    if (eq > 0 && NAME.test(name) && response) out[name] = response;
  }
  return out;
}
const fill = (text, args) => text.replace(/\\n/g, "\n").replaceAll("{args}", () => args.trim()).replaceAll("{date}", () => new Date().toLocaleDateString()).replaceAll("{time}", () => new Date().toLocaleTimeString())
  .replace(/\{random:([^}]+)\}/g, (_, l) => { const a = l.split("|"); return a[Math.floor(Math.random() * a.length)]; });

function register() {
  for (const remove of removers.splice(0)) remove();
  for (const [name, source] of Object.entries({ ...parse(S.commands), ...own() })) {
    const local = source.startsWith("~"), response = local ? source.slice(1).trim() : source;
    try {
      removers.push(phoenix.commands.register({
        name, description: `${local ? "Only you see: " : ""}${response}`.slice(0, 100),
        ...(response.includes("{args}") ? { options: [{ name: "args", description: "Goes where the response says {args}", type: "text" }] } : {}),
        execute(args, ctx) { const text = fill(response, String(ctx.options?.args ?? args ?? "")); if (local) return void ctx.reply(text); return text; },
      }));
    } catch (e) { phoenix.log.warn(`CustomCommands: /${name}: ${e.message}`); }
  }
}
register();
phoenix.onUnload(() => { for (const remove of removers.splice(0)) remove(); });

const suggest = (typed) => Object.keys(own()).filter((n) => n.includes(typed.toLowerCase()));
phoenix.commands.register({
  name: "tag",
  description: "Your own commands",
  subcommands: [
    { name: "add", description: "Make or replace a command", options: [{ name: "name", description: "Lowercase letters, digits, - and _", type: "text", required: true, maxLength: 32 }, { name: "response", description: "What it sends. Start with ~ to show it only to you", type: "text", required: true }] },
    { name: "remove", description: "Delete a command made with /tag add", options: [{ name: "name", description: "Which one", type: "text", required: true, autocomplete: suggest }] },
    { name: "list", description: "All of them" },
  ],
  execute(_args, ctx) {
    const [sub] = ctx.subcommand ?? [], all = own(), name = String(ctx.options?.name ?? "").trim().toLowerCase().replace(/^\//, "");
    if (sub === "add") {
      if (!NAME.test(name) || name === "tag") return void ctx.reply("A name is 1 to 32 lowercase letters, digits, - and _.");
      phoenix.storage.set("commands", { ...all, [name]: String(ctx.options.response) });
      register();
      return void ctx.reply(`/${name} is ready.`);
    }
    if (sub === "remove") {
      if (!(name in all)) return void ctx.reply(name in parse(S.commands) ? "That one is in this plugin's settings; remove its line there." : `There is no /${name}.`);
      delete all[name];
      phoenix.storage.set("commands", all);
      register();
      return void ctx.reply(`Removed /${name}.`);
    }
    ctx.reply(Object.entries({ ...parse(S.commands), ...all }).map(([n, t]) => `/${n}: ${t}`).join("\n") || "None yet.");
  },
});
