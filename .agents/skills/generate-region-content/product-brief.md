# Product brief

Pleasure Island is a **game for exploring real places** through puzzles.

> Open the map, pick any puzzle nearby, go there and solve it. Finish every puzzle in an area to complete the zone.

## Intent

- Curate **puzzle locations** worth experiencing in a region — not list everything, and not sell generic day-trip routes
- Group locations into **zones**: named geographic areas (e.g. Lazi, San Juan) that act as progress buckets ("Lazi 2/5")
- One game loop, no game modes: region map → zone → location → steps
- Players choose locations in any order; nothing is gated behind another location

## What we are building

1. Start from classic place clusters (old town, waterfall area, coastal stretch) as geography hints
2. Shape those clusters into zones a player can finish in a session
3. Turn each place into a location with gameplay steps — destinations are puzzles, not checklist pins

Launch region: **Siquijor** (explored by scooter). Other regions follow the same model.

## Optional locations (planned)

`puzzle_chains.optional` marks a location as an extra (“Extra” label). The plan is for optional locations not to count toward zone completion; today they still count. Use sparingly.

## Out of product scope

- Trails / ordered routes / secret-route adventures (legacy; not surfaced to players)
- Multi-day treks
- Experiences that require booking a tour operator / guide to access the core gameplay
- A “routes only / no puzzles” product
- Treasure rewards (optional system; not part of this content pipeline)

## Domain terms (fixed)

- **region** — geographic grouping
- **zone** — named geographic group of locations within a region; progress bucket
- **chain** — location (map pin); UI may say “puzzle”
- **step** — ordered clue/puzzle inside a location
- **trail** — legacy ordered playlist of locations; do not author unless asked
- **explore_visible** — legacy column name; true means the published location is shown on the player map
