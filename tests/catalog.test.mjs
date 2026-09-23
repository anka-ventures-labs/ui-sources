import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { validateCatalog } from "../scripts/validation.mjs";

const catalog = JSON.parse(fs.readFileSync(new URL("../skills/ui-sources/catalog.json", import.meta.url), "utf8"));
const now = new Date("2026-09-23T00:00:00Z");

test("accepts the verified pilot catalog", () => {
  assert.deepEqual(validateCatalog(catalog, now), []);
});

test("rejects duplicate IDs", () => {
  const invalid = structuredClone(catalog);
  invalid.entries[1].id = invalid.entries[0].id;
  assert.ok(validateCatalog(invalid, now).some((error) => error.includes("duplicate id")));
});

test("rejects missing license scope", () => {
  const invalid = structuredClone(catalog);
  delete invalid.entries[0].license.scope;
  assert.ok(validateCatalog(invalid, now).some((error) => error.includes("license code, scope, and evidence")));
});

test("rejects unpinned license evidence", () => {
  const invalid = structuredClone(catalog);
  invalid.entries[0].license.evidenceUrl = "https://github.com/motiondivision/motion/blob/main/LICENSE.md";
  assert.ok(validateCatalog(invalid, now).some((error) => error.includes("license evidence must be a pinned")));
});

test("rejects instruction prose in dependency lists", () => {
  const invalid = structuredClone(catalog);
  invalid.entries[1].adoption.addsDependencies = ["Check manifest before install"];
  invalid.entries[1].adoption.dependenciesKnown = true;
  assert.ok(validateCatalog(invalid, now).some((error) => error.includes("invalid package name")));
});

test("rejects stale entry verification against wall clock", () => {
  assert.ok(validateCatalog(catalog, new Date("2027-04-01T00:00:00Z")).some((error) => error.includes("older than 180 days")));
});

test("rejects malformed top-level verification date", () => {
  const invalid = structuredClone(catalog);
  invalid.verifiedAt = "not-a-date";
  assert.ok(validateCatalog(invalid, now).some((error) => error.includes("valid YYYY-MM-DD verifiedAt required")));
});

test("rejects insecure source URLs", () => {
  const invalid = structuredClone(catalog);
  invalid.entries[0].docsUrl = "http://motion.dev/docs/react-animation";
  assert.ok(validateCatalog(invalid, now).some((error) => error.includes("docsUrl must use https")));
});

test("lookup returns relevant matches and ANDs multi-word queries", () => {
  const script = path.resolve("skills/ui-sources/lookup.mjs");
  const hero = spawnSync(process.execPath, [script, "animated", "hero"], { encoding: "utf8" });
  assert.equal(hero.status, 0);
  assert.match(hero.stdout, /kokonut-shape-hero/);
  const noCombinedMatch = spawnSync(process.execPath, [script, "card", "text"], { encoding: "utf8" });
  assert.equal(noCombinedMatch.status, 1);
  assert.match(noCombinedMatch.stdout, /No catalog match/);
});

test("lookup rejects queries that are too short", () => {
  const script = path.resolve("skills/ui-sources/lookup.mjs");
  const result = spawnSync(process.execPath, [script, "a"], { encoding: "utf8" });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /at least two characters/);
});
