# Siquijor content worksheet

Field worksheet for the Siquijor launch content pass. Snapshot of the live project on 2026-10-04: 6 published scooter trails (all free), 42 published locations, 9 with at least one question (21 questions in total). Every location is still in "no zone", and most have `place_type = other`.

The player app now shows trails with **secret routes**:

- Before play, the trail detail shows "What to expect", which is a stop-type summary built from `place_type` (e.g. "2 waterfalls, a viewpoint and a food stop"). It also shows "Includes", which is the trail `highlights`.
- Stops are revealed one at a time during play by the next-stop card (name, distance, Google Maps).

So `place_type` and `highlights` are now player-facing copy. Fill them in carefully.

## 1. Per-trail checklist

For each trail:

- [ ] 4-6 stops, 2-4 hours on a scooter, ending somewhere satisfying (sunset spot, food, swim).
- [ ] Every stop has at least one durable observation puzzle (something physically there that won't change: plaque, sign, carving, count of objects). No puzzles that depend on staff, opening hours, or temporary signs.
- [ ] Optional stops are genuinely skippable (detours, food). The player can skip them from the next-stop card.
- [ ] `highlights` names well-known stops honestly (e.g. "Cambugahay Falls") rather than generic perks ("Scooter-friendly").
- [ ] Description frames it as a puzzle adventure, not an itinerary. Remove placeholder text such as "Stub puzzles for now".
- [ ] Duration / distance match a real ride-test.
- [ ] Ride-tested start to finish on a scooter, including the Google Maps directions between stops.

## 2. Locations: current state and suggested place types

The suggested `place_type` values are guesses from the location names. Confirm them on site, then set them in the dashboard (Location details → Place type).

| Location | Trail (opt = optional stop) | Questions | Current type | Suggested type |
| --- | --- | --- | --- | --- |
| Mt Bandilaan Healing Park | Bandilaan Mysteries | 2 | other | nature |
| Observation Tower | Bandilaan Mysteries | 3 | other | viewpoint |
| Cantabon Cave | Bandilaan Mysteries | 0 | other | cave |
| Triad Cafe | Bandilaan Mysteries (opt) | 0 | eatery | eatery |
| Holy Mountain Overlook | Larena North | 1 | other | viewpoint |
| Larena Boardwalk | Larena North | 1 | other | landmark |
| Tulapos Marine Sanctuary | Larena North | 0 | other | beach |
| Three Trees | Larena North (opt) | 0 | other | nature |
| Lazi Town | Lazi Waterfalls | 2 | other | religious (church / convent) or landmark |
| Cambugahay Falls | Lazi Waterfalls | 0 | other | waterfall |
| Firefly | Lazi Waterfalls | 0 | other | nature |
| Alawihao River | Lazi Waterfalls (opt) | 0 | other | nature |
| Lacong Falls | Lazi Waterfalls (opt) | 0 | other | waterfall |
| Laga-an Falls | Lazi Waterfalls (opt) | 0 | other | waterfall |
| Man-made Forest | Lazi Waterfalls (opt) | 0 | other | nature |
| Sambulawan Cave | Lazi Waterfalls (opt) | 0 | other | cave |
| Sinunugan Falls | Lazi Waterfalls (opt) | 0 | other | waterfall |
| Maria Town | Maria East | 3 | other | landmark or religious |
| Pisong Viewpoint | Maria East | 0 | other | viewpoint |
| Salagdoong Beach | Maria East | 0 | other | beach |
| Cangbangag Falls | Maria East (opt) | 1 | other | waterfall |
| Olang Arts Park | Maria East (opt) | 0 | other | art |
| Paliton Beach | San Juan Sunset | 0 | other | beach |
| Dolche Amore | San Juan Sunset | 0 | eatery | eatery |
| Nereida - Mabuhay Beach | San Juan Sunset | 0 | eatery | beach or eatery |
| Night Market | San Juan Sunset | 5 | eatery | market |
| Judark Coffee | San Juan Sunset (opt) | 0 | eatery | eatery |
| Kape Anan | San Juan Sunset (opt) | 3 | eatery | eatery |
| Lala-o Bridge Night Bars | San Juan Sunset (opt) | 0 | eatery | bar |
| Balete Tree | South Quiet Coast | 0 | other | nature (or landmark) |
| Kawayan Resort Steps | South Quiet Coast | 0 | other | beach |
| Lugnason Falls | South Quiet Coast | 0 | other | waterfall |
| Pitigo Cliffs | South Quiet Coast | 0 | other | viewpoint |
| Hidden Valley Restaurant | South Quiet Coast (opt) | 0 | eatery | eatery |
| Calipay Spring Park | (side find) | 0 | other | spring |
| Baha Bar | (side find) | 0 | eatery | bar |
| Bóta | (side find) | 0 | eatery | eatery |
| BuCafe | (side find) | 0 | eatery | eatery |
| Jungle Kingdomes | (side find) | 0 | eatery | eatery |
| La Canope | (side find) | 0 | eatery | eatery |
| Tawhay Hill Cafe | (side find) | 0 | eatery | eatery |
| Woods Cafe | (side find) | 0 | eatery | eatery |

Notes:

- San Juan Sunset currently summarises as "6 food stops", which undersells it. Fixing Paliton Beach, Night Market and the bars will make the summary read properly.
- Lazi Waterfalls has 9 stops (6 optional). That is too many for one ride; consider splitting it, or trimming to the 2-3 best falls.
- Bandilaan Mysteries and Larena North have only 4 stops each, which is fine if each stop carries 2+ questions.

## 3. Side finds

Side finds are the 8 locations not on any trail. They show on the map as purple puzzle pins.

- [ ] Each needs one short puzzle (1-2 questions). Right now all of them have zero questions.
- [ ] Keep 5-10 total. Drop any café that might close or change hands.
- [ ] Mark lower-priority ones `optional` (shown to players as "Extra").
- [ ] Optional: group them into zones (e.g. San Juan, Siquijor town, Lazi) so players see "San Juan 2/5" progress and a zone-complete screen. Without zones they still work as plain pins.

A trail stop can never be a side find. If a location should be both, keep it on the trail and pick a different side find nearby.

## 4. What the agent could not do

These need you and your partner on the island:

- Writing observation puzzles: they need on-site details.
- Confirming place types and choosing the final stops.
- Ride-testing.

The table above is a starting point. Place types were not changed in the live database. Set them in the dashboard once confirmed.
