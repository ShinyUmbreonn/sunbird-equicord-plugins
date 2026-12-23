# Equicord plugins for Sunbird

A plugin repository for [Sunbird](https://sunbird.tools) (Discord Phoenix): **146 plugins** from the Equicord and Vencord
plugin lists. Add it in **Settings → Sunbird** as a plugin repository, and the plugins show up in the catalog beside the
official ones.

- **65 rewritten** Sunbird plugins that behave like their Equicord originals (Message Logger+, IRC colors, sed,
  theme tools, ...), written against Phoenix's own API.
- **81 bridged** from Equicord's own source by sunbird-equicord-bridge (a build step that compiles Equicord plugins against Phoenix's API), named `eq-<plugin>`.
  49 of those carry a warning: the original used something only Discord's web client has, so part of it is missing.
- **Nothing Sunbird already ships is duplicated**, unless the Equicord version does more (`eq-view-raw`, `eq-view-icons` and
  `eq-new-guild-settings` do). Where both exist, `official.json` records which and why.

## Adding it

In Sunbird's settings add the plugin repository `ShinyUmbreonn/sunbird-equicord-plugins`. It reads `external.json` from the latest
release, which carries every plugin file as an asset. Any HTTPS address that serves `external.json` and the plugin files beside it
works as well.

## Building

```
npm run build   # merges ../sunbird-equicord-ports and ../sunbird-equicord-bridge into dist/
npm run check   # every entry has a valid name, its file, and a matching sha256
```

`dist/external.json` is the index: `name`, `description`, `url` (relative), `sha256`, and a `warning` where features are missing.
[`rust/`](rust) holds the plugins that are compiled (`quoter`), with their source and how to build them.
When a rewritten port exists for a plugin, the bridged copy is left out so the two never run together.

## Status and licence

Tested against a fake `phoenix` and loaded in a real QuickJS engine; **only a few have been run in a live Phoenix client**.
Client mods go against Discord's Terms of Service.

The bridged plugins contain Equicord and Vencord code, so everything here is under **GPL-3.0-or-later** (see `LICENSE`).
The font inside `quoter` is a cut-down Liberation Sans under the SIL Open Font License (`rust/quote-card/fonts/OFL.txt`).

## Themes and notes

- [`themes/`](themes): a Midnight (Tokyo Night) theme for Phoenix, with panel layout and font.
- [`docs/phoenix-element-ids.md`](docs/phoenix-element-ids.md): the IDs a Phoenix theme can style, and how to record them.
