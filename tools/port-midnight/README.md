# port-midnight

Ports a [midnight](https://github.com/refact0r/midnight-discord) flavor to a Discord Phoenix `.theme.css`.

```sh
curl -fsSLO https://refact0r.github.io/midnight-discord/build/midnight.css
node port-midnight.mjs --theme midnight-tokyo-night.theme.css --midnight midnight.css --out midnight-tokyo-night.theme.css
```

`--theme` is the flavor file as Vencord or Equibop loads it (its option block and palette), `--midnight` the stylesheet it
`@import`s. No dependencies. It prints every option in the flavor and what became of it.

- `lib/css-colors.mjs` evaluates the CSS colors midnight uses (`var()`, `hsl()`, `oklch()`, `color-mix()`, gradients) down
  to `#rrggbb` and `rgba()`, which is all Phoenix's theme parser reads.
- Midnight marks the Discord color variables it does not use with `lime`, `magenta` and so on. Phoenix may use them, so they are
  left at its defaults.
- `lib/svg-crescent.mjs` reads a crescent SVG icon as two circles, which element rules can draw. Other icon shapes are reported as not ported.
- Layout rules are written against Phoenix's element IDs, each beside the midnight selector it stands for. Another flavor
  changes colors and options, but the layout is this script's, written for `--small-user-panel: on` and midnight 2.1.
