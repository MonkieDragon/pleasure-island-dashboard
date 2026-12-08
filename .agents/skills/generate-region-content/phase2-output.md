# Phase 2 output

Expand **approved** Phase 1 zones into location + step drafts. Align with dashboard schema (`zones`, `puzzle_chains`, `puzzle_steps`). Do not insert into Supabase unless asked.

Domain: **zone** → **locations** (chains, any order) → ordered **steps**.

## Draft shape (per zone)

```markdown
# Phase 2 — <Zone name>
**Region:** <name>

## Locations

### <Location title>
- latitude / longitude (best effort; mark `verify_on_site` if unsure)
- place_type (e.g. temple, waterfall, viewpoint, market)
- explore_visible: true
- optional: false (true only for a deliberate extra)
- steps_unordered: false (true when the questions can be answered in any order)
- notes (access, tickets, parking)
- steps (order_index from 0):

#### Step 0
- type: info | text | number | multiple_choice | qr | interactive
- content: …
- answer: … (if question type; canonical single-token where applicable)
- multiple_choice_options: […] (if multiple_choice)
- hints: [{ "text": "…", "delaySeconds": 30 }] (question types)
- interactive config: only if type is interactive (see subtypes below)
- latitude / longitude: optional per-step pin
- verify_on_site: true | false

#### Step 1
- …
```

## Step types (from dashboard)

- `info` — content only
- `text` — content + `answer` (+ hints)
- `number` — content + `answer` (+ hints)
- `multiple_choice` — content + options + correct answer (+ hints)
- `qr` — content + qr payload string (only if real or planned)
- `interactive` — content + config subtype:
  - `camera_overlay`
  - `symbol_codex` (each `symbols` entry is an uploaded image path or a `#rrggbb` hex colour, shown as a coloured circle)
  - `code_wheel`
  - `jigsaw`

Prefer simpler types unless assets exist or the user requests interactive.

## Constraints

- Every Phase 1 location for the zone appears once
- Each location belongs to this zone only
- Every location should have at least one question step (an info-only location has nothing to solve)
- No step may depend on having visited another location
- Prefer on-site observation over trivia
- If the user attaches photos, rewrite steps to match visible detail

## Delivery

Default: markdown drafts for review. Offer JSON only if asked for import. Keep region file Phase 1 status `approved` when Phase 2 starts.
