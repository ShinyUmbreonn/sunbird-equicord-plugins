// node scripts/build.mjs: merges the hand-written ports and the bridged Equicord plugins into one
// plugin repository (dist/): the .js files plus external.json, the index Sunbird's repository list reads.
// A bridged plugin is left out when a hand-written port of the same plugin exists.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ports = resolve(process.env.PORTS_DIR ?? "../sunbird-equicord-ports");
const bridge = resolve(process.env.BRIDGE_DIR ?? "../sunbird-equicord-bridge");
const out = new URL("../dist/", import.meta.url).pathname;
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// plugins Sunbird already ships are not published again, whatever they are called ("eq-view-raw" is "view-raw")
const official = JSON.parse(readFileSync(new URL("../official.json", import.meta.url), "utf8"));
const norm = (n) => n.replace(/^eq-/, "").replace(/[-_]/g, "").toLowerCase();
const shipped = new Set([...official.names, ...official.extra].map(norm));
const keep = new Set(Object.keys(official.keep ?? {})); // Equicord's version does more than Sunbird's, so both ship
const duplicates = [];

const header = (src, key) => new RegExp(`^// @${key}\\s+(.*)$`, "m").exec(src)?.[1]?.trim();
const index = [];
const taken = new Set();

function add(dir, file, extra = {}) {
  const name = file.replace(/\.js$/, "");
  const text = readFileSync(join(dir, file));
  const description = header(text.toString("utf8"), "description");
  if (!description) throw new Error(`${file}: no // @description`);
  copyFileSync(join(dir, file), join(out, file));
  taken.add(name);
  index.push({ name, description, format: "js", url: file, sha256: createHash("sha256").update(text).digest("hex"), ...extra });
}

for (const f of readdirSync(join(ports, "plugins")).filter((f) => f.endsWith(".js")).sort()) {
  if (shipped.has(norm(f.replace(/\.js$/, ""))) && !keep.has(f.replace(/\.js$/, ""))) { duplicates.push(f.replace(/\.js$/, "")); continue; }
  add(join(ports, "plugins"), f);
}

// compiled plugins (rust/), whose name, description and version are in the module's own manifest
const built = new URL("../rust/built/", import.meta.url).pathname;
for (const { name, manifest } of readFileSync(join(built, "plugins.jsonl"), "utf8").trim().split("\n").map((l) => JSON.parse(l))) {
  if (taken.has(name)) throw new Error(`${name} is both a .js and a compiled plugin`);
  const bytes = readFileSync(join(built, `${name}.wasm`));
  copyFileSync(join(built, `${name}.wasm`), join(out, `${name}.wasm`));
  taken.add(name);
  index.push({ name, description: manifest.description, format: "wasm", version: manifest.version, ...(manifest.platform && { platform: manifest.platform }), url: `${name}.wasm`, sha256: createHash("sha256").update(bytes).digest("hex") });
}

const bridged = JSON.parse(readFileSync(join(bridge, "dist/external.json"), "utf8"));
let skipped = 0;
for (const e of bridged) {
  if (taken.has(e.name.replace(/^eq-/, ""))) { skipped++; continue; }
  if (shipped.has(norm(e.name)) && !keep.has(e.name)) { duplicates.push(e.name); continue; }
  add(join(bridge, "dist"), `${e.name}.js`, e.warning ? { warning: e.warning } : {});
}

index.sort((a, b) => a.name.localeCompare(b.name));
writeFileSync(join(out, "external.json"), JSON.stringify(index, null, 2) + "\n");
console.log(`${index.length} plugins in dist/ (${skipped} bridged ones left out because a hand-written port exists)`);
console.log(`left out because Sunbird already ships them (${duplicates.length}): ${duplicates.join(", ")}`);
