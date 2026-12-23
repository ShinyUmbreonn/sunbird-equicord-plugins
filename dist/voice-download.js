// @description Adds "Download Voice Message" to the menu of voice messages: opens the audio file in your browser, where you can save it (port of Vencord's VoiceDownload)
// @version 1.0.0
// @author sunbird-equicord-ports
// @permissions http
// @platform desktop

const IS_VOICE_MESSAGE = 1 << 13;
// A forwarded voice message keeps its file in the snapshot.
const files = (m) => [m, ...(m?.message_snapshots ?? []).map((s) => s.message)].filter((x) => x && (x.flags & IS_VOICE_MESSAGE || x.attachments?.some((a) => a.waveform))).flatMap((x) => x.attachments ?? []);

phoenix.ui.addMessageAction({
  label: "Download Voice Message",
  visible: (ctx) => files(ctx.message).length > 0,
  onPress(ctx) {
    const [file] = files(ctx.message);
    try { phoenix.ui.openUrl(file.url); } catch (e) { phoenix.ui.copy(file.url); phoenix.ui.toast(`Couldn't open your browser, so the link was copied (${e.message})`); }
  },
});
