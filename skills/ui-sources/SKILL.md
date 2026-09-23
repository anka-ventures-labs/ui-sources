---
name: ui-sources
description: Find vetted UI component and animation references for a concrete website or app task. Use when an implementation needs a component source, animated pattern, chart, or interaction example; not for general visual direction.
---

# UI Sources

Use this catalog to find a relevant upstream source, not to impose a visual
style. The project's `DESIGN.md` and existing design consultation/review
guidance define the visual direction and take precedence over catalog examples.

## Workflow

1. Read the project's `DESIGN.md` if present and inspect its framework, existing
   UI primitives, and installed animation dependencies.
2. Read `catalog.json` next to this `SKILL.md`, or run `lookup.mjs` from that
   same skill directory to search the concrete need. If the adjacent catalog
   cannot be found, stop and report that the skill installation is incomplete;
   do not silently substitute an unverified source. Recommend at most two
   relevant entries. If none fit the project's stack or an entry is stale, say
   so and research the appropriate upstream source instead of forcing a match.
3. Before recommending implementation, open the entry's official docs and
   re-check its license evidence and current registry manifest. State the full
   license identifier and scope together, dependencies that would be added (or
   say they are not yet known), and relevant accessibility/performance caveats.
4. Stop before installing or copying registry code unless the user has approved
   that component/dependency. Never run an unreviewed registry URL or use a
   blanket `--yes` install. Once approved, inspect the generated diff and retain
   applicable upstream attribution/license notices. Record the resolved registry
   item and source revision in the consuming project's documentation when code
   is adopted.
5. Adapt to the project's tokens and interaction model. Keep content visible
   without animation, honor `prefers-reduced-motion`, provide keyboard/focus
   equivalents, and avoid decorative motion that obscures content or harms
   performance. For charts, provide an accessible summary or data alternative.

The catalog is metadata and pointers only. Do not vendor source code into this
repo. The same source and recommendation rules apply in Codex and Claude.
