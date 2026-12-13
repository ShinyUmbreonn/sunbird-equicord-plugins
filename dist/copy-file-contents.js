// @description Adds "Copy File Contents" to the menu of messages with a text attachment: copies the file's text (port of Equicord's CopyFileContents)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions http

const MAX_BYTES = 1_000_000;
const TEXT_EXT = /\.(txt|md|log|json|ya?ml|toml|ini|cfg|conf|csv|tsv|xml|html?|css|js|mjs|cjs|jsx|ts|tsx|py|rs|go|java|kt|c|h|cpp|hpp|cs|sh|bash|zsh|ps1|bat|sql|lua|luau|rb|php|swift|diff|patch)$/i;

const textFiles = (message) =>
  (message?.attachments ?? []).filter((a) => a.size <= MAX_BYTES && (a.content_type?.startsWith("text/") || TEXT_EXT.test(a.filename ?? "")));

phoenix.ui.addMessageAction({
  label: "Copy File Contents",
  visible: (ctx) => textFiles(ctx.message).length > 0,
  async onPress(ctx) {
    const file = textFiles(ctx.message)[0];
    try {
      const res = await phoenix.fetch(file.url);
      if (!res.ok) return phoenix.ui.toast(`Couldn't download it (HTTP ${res.status})`);
      phoenix.ui.copy(res.text());
      phoenix.ui.toast(`Copied ${file.filename}`);
    } catch (e) {
      phoenix.ui.toast(`Couldn't copy it: ${e.message}`);
    }
  },
});
