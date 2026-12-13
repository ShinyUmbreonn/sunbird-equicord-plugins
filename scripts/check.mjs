// node scripts/check.mjs: checks dist/external.json the way Sunbird reads it (names, files, sha256).
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
const dir = new URL("../dist/", import.meta.url).pathname;
const index = JSON.parse(readFileSync(dir + "external.json", "utf8"));
let bad = 0;
const names = new Set();
for (const e of index) {
  const problems = [];
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(e.name)) problems.push("name");
  if (names.has(e.name)) problems.push("duplicate"); names.add(e.name);
  if (!e.description) problems.push("description");
  if (!existsSync(dir + e.url)) problems.push("missing file");
  else if (createHash("sha256").update(readFileSync(dir + e.url)).digest("hex") !== e.sha256) problems.push("sha256");
  else if (/\/home\/|\/Users\/|[A-Z]:\\Users\\/.test(readFileSync(dir + e.url, "utf8"))) problems.push("contains a local path");
  if (problems.length) { bad++; console.log("BAD", e.name, problems.join(", ")); }
}
console.log(`${index.length - bad}/${index.length} entries ok`);
process.exit(bad ? 1 : 0);
