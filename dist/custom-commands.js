// @description Define your own slash commands that send canned text or reply only to you, one "name = response" per line in the plugin's settings (port of Equicord's CustomCommands)
// @version 1.0.0
// @author sunbird-equicord-ports

const settings = phoenix.settings.define({
  commands: {
    type: "text",
    multiline: true,
    title: "Commands",
    description: "One per line: name = response. Start the response with ~ to show it only to you.",
    default: "shrug = ¯\\_(ツ)_/¯\nnote = ~Remember to drink water",
    onChange: () => register(),
  },
});

let removers = [];

function parse(source) {
  const out = [];
  for (const line of source.split("\n")) {
    const eq = line.indexOf("=");
    if (eq < 0) continue;
    const name = line.slice(0, eq).trim().toLowerCase();
    let response = line.slice(eq + 1).trim();
    if (!/^[a-z0-9_-]{1,32}$/.test(name) || !response) continue;
    const local = response.startsWith("~");
    if (local) response = response.slice(1).trim();
    out.push({ name, response, local });
  }
  return out;
}

function register() {
  for (const remove of removers) remove();
  removers = [];
  for (const { name, response, local } of parse(settings.commands)) {
    const r = phoenix.commands.register({
      name,
      description: local ? "Custom command (only you see the answer)" : "Custom command",
      execute: (args, ctx) => {
        const text = response.replaceAll("{args}", args.trim());
        if (local) return void ctx.reply(text);
        return text;
      },
    });
    if (typeof r === "function") removers.push(r);
  }
}

register();
phoenix.onUnload(() => { for (const remove of removers) remove(); });
