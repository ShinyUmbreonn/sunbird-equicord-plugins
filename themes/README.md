# Themes

## Midnight (Tokyo Night)

A port of [refact0r's midnight](https://github.com/refact0r/midnight-discord) (Tokyo Night flavor, MIT) to Discord Phoenix.

Copy `midnight-tokyo-night.theme.css` and the `fonts/` folder into Sunbird's `themes` folder (**Settings → Sunbird →
Themes → Open folder**), then pick it in the Themes tab.

What's ported:

- **Colors:** every surface, text, accent, border, hover, mention and status color, computed from midnight's own HSL values.
  The accent is a setting (`@param accent`).
- **Layout:** floating rounded cards with a 12px gap, for the sidebar, user panel, chat, member list, DM profile and friends
  page. IDs are in [`docs/phoenix-element-ids.md`](../docs/phoenix-element-ids.md).
- **Font:** Figtree (SIL Open Font License, `fonts/OFL.txt`) in place of Discord's main font.

What isn't: custom window buttons, the moon icon, blur and transparency, the background image, the chat bar and top bar
options. They restyle Discord's web page, and Phoenix has no web page.

Don't drop midnight's original `.theme.css` into the folder. It uses the same variable names as Phoenix (`--bg-1`, `--text-3`
and so on) with different meanings, so the colors come out wrong.
