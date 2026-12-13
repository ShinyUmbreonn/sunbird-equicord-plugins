// @description Lets you copy and save avatars you open in the media viewer, the way attachments can be (port of Equicord's UnlockedAvatarZoom)
// @version 1.0.0
// @author sunbird-equicord-ports

if (!phoenix.ui.unlockAvatarViewer) {
  phoenix.log.warn("UnlockedAvatarZoom: this Phoenix build has no avatar viewer to unlock");
} else {
  const off = phoenix.ui.unlockAvatarViewer();
  phoenix.onUnload(() => off?.());
}
