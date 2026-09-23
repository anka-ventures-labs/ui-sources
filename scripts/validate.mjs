import fs from "node:fs";
import { validateCatalog } from "./validation.mjs";

const catalogPath = process.argv[2] ?? new URL("../skills/ui-sources/catalog.json", import.meta.url);
let catalog;
try {
  catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
} catch (error) {
  console.error(`Could not read catalog: ${error.message}`);
  process.exit(1);
}

const now = process.env.UI_SOURCES_NOW ? new Date(`${process.env.UI_SOURCES_NOW}T00:00:00Z`) : new Date();
const errors = validateCatalog(catalog, now);
if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Validated ${catalog.entries.length} UI source entries.`);
}
