# Compiled plugins

Plugins that need raw bytes, which Sunbird's JavaScript plugins don't get, so they are Rust compiled to WebAssembly.

- `quoter/`: the plugin. `quote-card/`: draws the picture, and knows nothing of Discord (`cargo test`, or
  `cargo run --example card -- avatar.png "text" "Name" "username" out.png [gray]`; both need a `--target` for your computer).
- `built/`: what `./build.sh` made, which `npm run build` puts in the catalogue.
- `harness.patch`: tests for a Sunbird checkout's `crates/plugin-harness`, which run the built plugin with no Discord.

`./build.sh <sunbird checkout>` needs the toolchain in `rust-toolchain.toml` and Binaryen's `wasm-opt` (or `WASM_OPT`).

`quote-card/fonts/` holds Liberation Sans cut down to fewer letters and renamed, under the SIL Open Font License (`OFL.txt`).
