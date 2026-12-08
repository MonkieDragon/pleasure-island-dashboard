# Phase 1 output

Emit a **region zone portfolio** only. No coordinates, step text, answers, or puzzle types.

## Markdown shape (default for review)

```markdown
# Phase 1 portfolio — <Region Name>

**Status:** draft
**Sources consulted:** (place clusters / geography; optional Reddit/blogs)
**Assumptions:** (how players get around, visitor type, session length)

## Summary
- N zones, M locations
- Must-sees covered; list notable omissions and why

## Zones

### 1. <Zone name>
- **Area:** where it is and roughly how big (e.g. “Lazi town and the falls road, ~10 km”)
- **Getting around:** walk | scooter | mixed
- **Session (rough):** e.g. half day to finish every location
- **Locations:**
  - <Name> — one line on why it is worth a puzzle
  - <Name> — …
- **Open questions:** (optional)

### 2. …

## Rejected candidates
| Candidate | Reason |
| --- | --- |
| … | tour-only / unsafe access / weak / etc. |

## Unassigned maybes
- <Place> — why not placed in a zone yet

## Coverage check
Confirm every location sits in exactly one zone. Flag zones with fewer than 3 or more than ~12 locations.
```

## Optional JSON (same content)

```json
{
  "region": "Siquijor",
  "status": "draft",
  "zones": [
    {
      "name": "string",
      "area": "string",
      "getting_around": "scooter",
      "session_note": "string",
      "locations": [{ "name": "string", "why": "string" }]
    }
  ],
  "rejected": [{ "name": "string", "reason": "string" }],
  "unassigned_maybes": [{ "name": "string", "note": "string" }]
}
```

## After emitting

1. Stop and ask for review (add / remove / move / approve).
2. Sync `regions/<slug>.md` draft sections to match.
