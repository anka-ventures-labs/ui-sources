import fs from "node:fs";

const query = process.argv.slice(2).join(" ").trim().toLowerCase();
if (!query) {
  console.error("Usage: node skills/ui-sources/lookup.mjs <use case or keyword>");
  process.exit(2);
}

let entries;
try {
  ({ entries } = JSON.parse(fs.readFileSync(new URL("./catalog.json", import.meta.url), "utf8")));
} catch (error) {
  console.error(`Could not read catalog: ${error.message}`);
  process.exit(1);
}
const terms = query.split(/\s+/).filter((term) => term.length > 1);
if (!terms.length) {
  console.error("Use a keyword of at least two characters.");
  process.exit(2);
}
const matches = entries.filter((entry) => {
  const haystack = [entry.id, entry.name, entry.summary, ...(entry.useCases ?? []), ...(entry.stacks ?? [])].join(" ").toLowerCase();
  return terms.every((term) => haystack.includes(term));
});

for (const entry of matches) {
  console.log(`${entry.id}\t${entry.name}\t${entry.docsUrl}`);
}
if (!matches.length) {
  console.log("No catalog match. Research the project's existing stack and a suitable upstream source.");
  process.exitCode = 1;
}
