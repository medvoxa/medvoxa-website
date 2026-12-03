// Compares translation keys between locales. No dependencies.
// Usage: node scripts/check-i18n.mjs   (exit code 1 on any mismatch or empty value)
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = "messages";
const base = "en";
const locales = readdirSync(root).filter((d) => d !== base);

const flatten = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === "object" && !Array.isArray(v) ? flatten(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]]
  );

let problems = 0;
let total = 0;
for (const file of readdirSync(join(root, base)).filter((f) => f.endsWith(".json"))) {
  const en = new Map(flatten(JSON.parse(readFileSync(join(root, base, file), "utf8"))));
  total += en.size;
  for (const loc of locales) {
    let other;
    try { other = new Map(flatten(JSON.parse(readFileSync(join(root, loc, file), "utf8")))); }
    catch { console.log(`MISSING FILE  ${loc}/${file}`); problems++; continue; }
    for (const key of en.keys()) if (!other.has(key)) { console.log(`MISSING KEY   ${loc}/${file}: ${key}`); problems++; }
    for (const key of other.keys()) if (!en.has(key)) { console.log(`EXTRA KEY     ${loc}/${file}: ${key}`); problems++; }
    for (const [key, val] of other) if (val === "" ) { console.log(`EMPTY VALUE   ${loc}/${file}: ${key}`); problems++; }
  }
}
console.log(`i18n check: ${total} English keys, locales compared: ${locales.join(", ")}, problems: ${problems}`);
process.exit(problems ? 1 : 0);
