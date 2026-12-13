// node scripts/official.mjs: refreshes official.json, the names of plugins Sunbird's own catalog already ships,
// so build.mjs doesn't publish a second plugin with the same name (installs are tracked by name).
import { writeFileSync, readFileSync, existsSync } from "node:fs";
const index = await (await fetch("https://assets.sunbird.tools/plugins/index.json")).json();
const names = (Array.isArray(index) ? index.map((e) => e.name) : Object.keys(index)).sort();
const file = new URL("../official.json", import.meta.url);
// names of bundled plugins that are installed but not in the public index, kept across refreshes
const extra = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")).extra ?? [] : [];
writeFileSync(file, JSON.stringify({ fetched: new Date().toISOString().slice(0, 10), names, extra }, null, 2) + "\n");
console.log(`${names.length} official plugins (+${extra.length} bundled)`);
