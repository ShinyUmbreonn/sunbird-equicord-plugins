#!/bin/sh
# ./build.sh <sunbird checkout>: builds the plugins into built/
set -eu
cd "$(dirname "$0")"
mkdir -p built
pack="${PLUGIN_PACK:-}"
if [ -z "$pack" ]; then
  (cd "$1" && cargo build --release -p plugin-pack)
  pack="${CARGO_TARGET_DIR:-$1/target}/release/plugin-pack"
fi
"$pack" quoter --out built > built/plugins.jsonl
