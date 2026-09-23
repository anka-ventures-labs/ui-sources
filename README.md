# UI Sources

Private, cross-agent discovery catalog for vetted UI components and animation
references. It points to upstream sources; it does not vendor component code or
install dependencies into consuming projects.

## Use

The `ui-sources` skill is in `skills/ui-sources/SKILL.md`. Agents should load it
for a concrete UI need, inspect the project's existing design and stack, then
recommend at most two relevant catalog entries. Catalog entries are pointers,
not blanket approval to install or copy code.

## Pilot scope

The initial catalog focuses on animated React/Tailwind website patterns and
charts: Motion's animation API, selected Kokonut UI components, and Bklit UI
charts. It is intentionally not a directory of every item in those collections.

## Validation

Run the built-in, dependency-free checks:

```sh
node scripts/validate.mjs
node skills/ui-sources/lookup.mjs hero
node --test tests/*.test.mjs
```

Every entry must have a use case, supported stack, pinned source/license
evidence, and verification date. Validation compares against the current date;
entries older than 180 days fail until reviewed.
