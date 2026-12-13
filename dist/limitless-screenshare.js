// @description Unlocks Go Live's HD, 1080p, 1440p, Source and 60 FPS options without Nitro (port of Equicord's LimitlessScreenshare)
// @version 1.0.0
// @author sunbird-equicord-ports

if (!phoenix.ui.unlockStreamQuality) {
  phoenix.log.warn("LimitlessScreenshare: this Phoenix build can't unlock stream quality");
} else {
  const off = phoenix.ui.unlockStreamQuality();
  phoenix.onUnload(() => off?.());
}
