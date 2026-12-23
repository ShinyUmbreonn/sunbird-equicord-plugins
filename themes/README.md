# Themes

## Midnight (Tokyo Night)

A port of [refact0r's midnight](https://github.com/refact0r/midnight-discord) (MIT), Tokyo Night flavor, to Discord Phoenix.
It is generated, not hand-drawn: [`tools/port-midnight`](../tools/port-midnight) reads the flavor file and the `midnight.css` it
imports, so a different flavor or a newer midnight is one command away.

Install: turn on the **Desktop Themes** plugin (the Themes tab and a saved theme only exist while it is on), copy
`midnight-tokyo-night.theme.css` and the `fonts/` folder into Sunbird's `themes` folder (Settings → Sunbird → Themes → Open
folder), then pick it in the Themes tab. Don't also turn on the **ClientTheme** plugin: a color from it replaces the saved theme.

### What is ported

| Midnight | Phoenix |
|---|---|
| `colors.css`: ~500 overrides of Discord's color variables, built from the flavor's palette | 310 token overrides, evaluated to plain colors. The other 137 are lime/magenta "unused" markers and are skipped |
| "panel separation": every panel a card (`--background-base-lower`, `--radius-lg`, `--border-thickness`, `--border-subtle`) with `--gap` between | The same cards on Phoenix's element IDs ([`docs/phoenix-element-ids.md`](../docs/phoenix-element-ids.md)); spacing fixed at the gap, since element rules have no `calc()` |
| `--small-user-panel: on` | The server list full height beside the channel list, with the user card under the channel list |
| `--font: 'figtree'` | Figtree in four weights standing in for Discord's main font |
| `--custom-dms-icon: custom` | Midnight's moon icon on the home button, from its SVG as a one-glyph font, with Midnight's hover color and size. It does not turn, and Phoenix cannot show it as selected |
| `--top-bar-height`, `--top-bar-button-position: titlebar` | A thin top bar with Phoenix's title, buttons and inbox hidden. Settings bring them back |
| `--border-thickness` | A setting |
| Discord's `--radius-lg` | A setting (16px by default) |

### What is not

`--animations` and the transition options (CSS transitions), `--custom-window-controls` (Phoenix draws none), the blur, background
image and custom chat bar options (off in this flavor), and message-level rules (unread divider, highlighted messages, embeds),
which need element IDs Phoenix does not expose. Midnight moves the inbox button into the chat titlebar; Phoenix paints the
title bar before the panels, which then cover anything of the button below the 12px bar, and its size is set by a wrapper
no selector reaches. So the inbox comes back with the top bar settings instead.

The sidebar is 16px narrower than midnight's because Phoenix lays its contents out at a fixed width, so a few long DM names
are clipped.

Don't drop midnight's original `.theme.css` into the folder. It uses the same variable names as Phoenix (`--bg-1`, `--text-3`
and so on) with different meanings, so the colors come out wrong.

The moon is the outline of [Font Awesome Free](https://fontawesome.com/license/free)'s solid moon icon (CC BY 4.0), which
midnight uses. Phoenix cannot tell whether the home button is selected, so it always looks selected. On a narrow channel list
the user card has no room left for your name; drag the list wider.
