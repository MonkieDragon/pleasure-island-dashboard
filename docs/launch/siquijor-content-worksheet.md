# Siquijor content worksheet

Field worksheet for the Siquijor launch content pass. Snapshot of the live project on 2026-12-08: 6 published zones, 44 locations (all in a zone, none optional), 0 published trails. Only 11 locations had at least one question (2 of them test rows), so the other 33 were unpublished the same day; they come back as their puzzles are written. South Coast currently has no published locations, so it is hidden on the player map. Most locations still have `place_type = other`.

How players see it: the region map shows each zone as a cluster with progress ("Lazi 2/5"). Zooming in shows the zone’s location pins. Tapping a pin opens the location card (name, place type, image, directions). Solving every location in a zone shows the zone-complete screen, so **every location in a zone needs something to solve**.

## 0. Remove test rows first

- [ ] Unpublish or delete **Quick Test** (Larena) and **Test Chain** (Bandilaan). They are published, so players see them as pins and they count toward zone totals.

## 1. Per-location checklist

For each location:

- [ ] At least one durable observation question (something physically there that won’t change: plaque, sign, carving, count of objects). No puzzles that depend on staff, opening hours, or temporary signs.
- [ ] Place type confirmed on site and set in the dashboard (Puzzle details → Place type).
- [ ] In the right zone. Every published location must have a zone.
- [ ] Playable on its own, in any order. No step may assume the player has been somewhere else first.
- [ ] Cafés and bars only if they are likely to stay open; one that closes leaves a zone impossible to finish.

## 2. Per-zone checklist

- [ ] A size a player can finish: roughly 3-12 locations, reachable by scooter in a session.
- [ ] Every location in the zone is solvable (no info-only locations), otherwise the zone can never show “Done”.
- [ ] Zone name players recognise; cover image set.

## 3. Locations by zone

The suggested `place_type` values are guesses from the location names. Confirm them on site, then set them in the dashboard.

| Location | Zone | Questions | Current type | Suggested type |
| --- | --- | --- | --- | --- |
| Holy Mountain Overlook | Larena | 1 | other | viewpoint |
| Larena Boardwalk | Larena | 1 | other | landmark |
| Three Trees | Larena | 0 | other | nature |
| Tulapos Marine Sanctuary | Larena | 0 | other | beach |
| Cantabon Cave | Bandilaan | 0 | other | cave |
| Mt Bandilaan Healing Park | Bandilaan | 2 | other | nature |
| Observation Tower | Bandilaan | 3 | other | viewpoint |
| Triad Cafe | Bandilaan | 0 | eatery | eatery |
| Cangbangag Falls | Maria | 1 | other | waterfall |
| Maria Town | Maria | 3 | other | landmark or religious |
| Olang Arts Park | Maria | 0 | other | art |
| Pisong Viewpoint | Maria | 0 | other | viewpoint |
| Salagdoong Beach | Maria | 0 | other | beach |
| Alawihao River | Lazi | 0 | other | nature |
| Cambugahay Falls | Lazi | 0 | other | waterfall |
| Firefly | Lazi | 0 | other | nature |
| Lacong Falls | Lazi | 0 | other | waterfall |
| Laga-an Falls | Lazi | 0 | other | waterfall |
| Lazi Town | Lazi | 2 | other | religious (church / convent) or landmark |
| Man-made Forest | Lazi | 0 | other | nature |
| Sambulawan Cave | Lazi | 0 | other | cave |
| Sinunugan Falls | Lazi | 0 | other | waterfall |
| Balete Tree | South Coast | 0 | other | nature (or landmark) |
| Hidden Valley Restaurant | South Coast | 0 | eatery | eatery |
| Kawayan Resort Steps | South Coast | 0 | other | beach |
| Lugnason Falls | South Coast | 0 | other | waterfall |
| Pitigo Cliffs | South Coast | 0 | other | viewpoint |
| Baha Bar | San Juan | 0 | eatery | bar |
| Bóta | San Juan | 0 | eatery | eatery |
| BuCafe | San Juan | 0 | eatery | eatery |
| Calipay Spring Park | San Juan | 0 | other | spring |
| Dolche Amore | San Juan | 0 | eatery | eatery |
| Judark Coffee | San Juan | 0 | eatery | eatery |
| Jungle Kingdomes | San Juan | 0 | eatery | eatery |
| Kape Anan | San Juan | 3 | eatery | eatery |
| La Canope | San Juan | 0 | eatery | eatery |
| Lala-o Bridge Night Bars | San Juan | 0 | eatery | bar |
| Nereida - Mabuhay Beach | San Juan | 0 | eatery | beach or eatery |
| Night Market | San Juan | 5 | eatery | market |
| Paliton Beach | San Juan | 0 | other | beach |
| Tawhay Hill Cafe | San Juan | 0 | eatery | eatery |
| Woods Cafe | San Juan | 0 | eatery | eatery |

Notes:

- San Juan has 15 locations, 10 of them eateries or bars. That is a lot to finish and heavy on businesses that may close. Consider trimming to the strongest 6-10, or splitting it.
- South Coast has no questions at all yet, so it cannot be completed.
- Lazi has 9 locations and only Lazi Town has questions.

## 4. What the agent could not do

These need you and your partner on the island:

- Writing observation puzzles: they need on-site details.
- Confirming place types and choosing which locations stay.
- Checking that every location is reachable and safe by scooter.

The table above is a starting point. Nothing was changed in the live database. Set values in the dashboard once confirmed.
