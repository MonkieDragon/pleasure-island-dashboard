---
name: generate-region-content
description: >-
  Generates Pleasure Island region content via a gated two-phase pipeline:
  Phase 1 zone portfolio (zones and their locations, no puzzles), then Phase 2
  locations and steps. Use when planning or generating zones, region catalogs,
  Siquijor / Chiang Mai (or other) puzzle locations, locations/chains, or
  puzzles/steps; or when capturing playtest feedback into content lessons.
---

# Generate region content

Reusable authoring workflow for any region. Domain terms (do not rename):
**region**, **zone**, **chain** (a location; UI may say “puzzle”), **step**.
**Trail** is a legacy term: do not author trails unless the user explicitly asks.

Read supporting docs as needed:
- [product-brief.md](product-brief.md)
- [hard-filters.md](hard-filters.md)
- [quality-rubric.md](quality-rubric.md)
- [phase1-output.md](phase1-output.md)
- [phase2-output.md](phase2-output.md)
- [lessons-learned.md](lessons-learned.md)
- Region memory under [regions/](regions/) (create `regions/<slug>.md` if missing)

## Hard rules

1. **Phase gate**: Always run Phase 1 first unless the user explicitly says Phase 1 for that region is already approved.
2. **No puzzles in Phase 1**: No step text, answers, coords, or puzzle types.
3. **One zone per location**: Every player-facing location belongs to exactly one zone in its region.
4. **Any order**: Players pick locations in any order. Do not design sequences that depend on visiting one location before another.
5. **Visible by default**: New player-facing locations use `explore_visible = true` (legacy column name; it means “shown on the player map”).
6. **Do not invent DB rows** unless the user asks to insert/import; drafts stay in chat / region files until then.

## Phase 1 — zone portfolio

Research order:

1. Classic place clusters and must-see geography (primary inspiration — not a tourist-package catalog)
2. Group places into zones: compact geographic areas a player can finish in a session
3. Apply [hard-filters.md](hard-filters.md); reject tour-operator-only / not independently doable
4. Note how players get around the region (walk, scooter) and any zone that needs a different mode
5. Optionally refine with Reddit / travel blogs (swap weak locations, add local favourites)
6. Load [lessons-learned.md](lessons-learned.md) and the region file; honour prior keep/maybe/never

Output using [phase1-output.md](phase1-output.md). Then **stop for human review**.

Update the region file: set Phase 1 status to `draft`, fill draft zones and location lists.

## Human review (between phases)

Accept edit requests: add/remove/swap locations, move a location to another zone, rename / merge / split zones.

After edits, re-emit the portfolio and keep the region file in sync.

Only enter Phase 2 when the user clearly approves Phase 1 (e.g. “Phase 1 approved”, “proceed to Phase 2”).

## Phase 2 — locations and steps

For approved zones only:

1. Expand each location into a location (chain) draft + ordered steps (puzzle play, not checklist copy)
2. Prefer photo-grounded puzzles when the user provides images
3. Follow [phase2-output.md](phase2-output.md) and [quality-rubric.md](quality-rubric.md)
4. Mark Phase 1 status `approved` on the region file if not already

Do not skip ahead to Phase 2 for unapproved zones.

## Learning loop

When the user shares playtest or portfolio feedback:

1. Append a dated entry to [lessons-learned.md](lessons-learned.md)
2. Update the region file (keep / maybe / never, access notes, rejected zones)
3. Promote stable, reusable rules into `hard-filters.md` or `quality-rubric.md` (ask before large rewrites of those files)

## New region

1. Create `regions/<slug>.md` using the Chiang Mai file’s section structure (zones in place of its legacy trail shapes)
2. Run Phase 1 (portfolio only)
3. Wait for approval before Phase 2
