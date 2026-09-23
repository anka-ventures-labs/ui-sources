const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const shaPattern = /^[0-9a-f]{40}$/i;
const maxAgeMs = 180 * 24 * 60 * 60 * 1000;

function parseDate(value) {
  if (typeof value !== "string" || !datePattern.test(value)) return null;
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== value ? null : parsed;
}

function isPinnedGitHubFile(url, sha) {
  return typeof url === "string" && url.startsWith(`https://github.com/`) && url.includes(`/blob/${sha}/`);
}

export function validateCatalog(catalog, now = new Date()) {
  const errors = [];
  if (!Number.isInteger(catalog?.version) || catalog.version < 1) errors.push("catalog: positive integer version required");
  const reviewedAt = parseDate(catalog?.verifiedAt);
  if (!reviewedAt) errors.push("catalog: valid YYYY-MM-DD verifiedAt required");
  else if (now - reviewedAt > maxAgeMs) errors.push("catalog: verification is older than 180 days");
  if (!Array.isArray(catalog?.entries) || catalog.entries.length === 0) return [...errors, "catalog: entries must be a non-empty array"];

  const ids = new Set();
  for (const entry of catalog.entries) {
    const id = entry?.id ?? "<missing>";
    if (!entry?.id || ids.has(entry.id)) errors.push(`${id}: missing or duplicate id`);
    ids.add(entry?.id);
    for (const key of ["name", "kind", "summary", "sourceUrl", "docsUrl", "sourcePath", "sourceFileUrl"]) {
      if (!entry?.[key]) errors.push(`${id}: missing ${key}`);
    }
    if (!Array.isArray(entry?.useCases) || entry.useCases.length === 0) errors.push(`${id}: useCases must be non-empty`);
    if (!Array.isArray(entry?.stacks) || entry.stacks.length === 0) errors.push(`${id}: stacks must be non-empty`);

    const date = parseDate(entry?.verifiedAt);
    if (!date) errors.push(`${id}: valid YYYY-MM-DD verifiedAt required`);
    else if (now - date > maxAgeMs) errors.push(`${id}: verification is older than 180 days`);
    if (typeof entry?.sourceCommit !== "string" || !shaPattern.test(entry.sourceCommit)) {
      errors.push(`${id}: full sourceCommit SHA required`);
    } else if (!isPinnedGitHubFile(entry.sourceFileUrl, entry.sourceCommit)) {
      errors.push(`${id}: sourceFileUrl must pin sourceCommit`);
    }

    const license = entry?.license;
    if (!license?.code || !license?.scope || !license?.evidenceUrl) errors.push(`${id}: license code, scope, and evidence required`);
    else if (!shaPattern.test(entry.sourceCommit ?? "") || !isPinnedGitHubFile(license.evidenceUrl, entry.sourceCommit)) {
      errors.push(`${id}: license evidence must be a pinned GitHub file at sourceCommit`);
    }

    const adoption = entry?.adoption;
    if (!adoption?.method || typeof adoption.dependenciesKnown !== "boolean") errors.push(`${id}: adoption method and dependenciesKnown required`);
    if (!Array.isArray(adoption?.addsDependencies)) errors.push(`${id}: addsDependencies must be an array`);
    else {
      if (adoption.dependenciesKnown === false && adoption.addsDependencies.length !== 0) {
        errors.push(`${id}: unknown dependencies must not be listed as known additions`);
      }
      for (const dependency of adoption.addsDependencies) {
        if (typeof dependency !== "string" || !/^[a-z0-9@][a-z0-9._/@+-]*$/i.test(dependency)) {
          errors.push(`${id}: invalid package name in addsDependencies`);
        }
      }
    }

    for (const [key, value] of Object.entries({
      sourceUrl: entry?.sourceUrl,
      docsUrl: entry?.docsUrl,
      sourceFileUrl: entry?.sourceFileUrl,
      evidenceUrl: license?.evidenceUrl,
      repositoryLicenseUrl: license?.repositoryLicenseUrl,
      excludedLicenseUrl: license?.excludedLicenseUrl,
    })) {
      if (value && !value.startsWith("https://")) errors.push(`${id}: ${key} must use https`);
    }
  }
  return errors;
}
