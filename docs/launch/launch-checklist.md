# Siquijor launch checklist

Free soft launch in Siquijor to find out whether people actually play puzzle locations around the island. The game is one loop: open the map, pick any puzzle location, go there and solve it, finish zones. Monetisation, partner perks and new regions wait until the review date below.

## Before launch

- [ ] Content pass done (see `siquijor-content-worksheet.md`): every published location has at least one durable question, a confirmed place type and the right zone.
- [ ] Decide the public build. `npm run deploy:web` in `pleasure-island` deploys a **test-mode** build (tester note, automatic feedback prompts). That is fine for a free soft launch. For a polished public build, export with `EXPO_PUBLIC_TEST_MODE=0`.
- [ ] Phone check on the deployed build: entry link, zone clusters and progress, location card, Google Maps hand-off, location permission prompt, solving a location, and the zone-complete screen.
- [ ] Decide how to ask players for a rating. The per-location rating prompt does not show in the current loop, so there is no rating data yet.

## Entry links / QR codes

The player app opens straight into a region from `?region=<slug>`, skipping onboarding and remembering the region. Add `src=<placement>` so each QR code can be measured separately:

```text
https://<web-host>/?region=siquijor&src=port
https://<web-host>/?region=siquijor&src=hostel-<name>
https://<web-host>/?region=siquijor&src=rental-<name>
```

- [ ] Port poster (ferry arrivals): `src=port`.
- [ ] Hostels and scooter rentals via the partner: one `src` per place.
- [ ] Each QR code tested by scanning it with a phone camera; it should land on the Siquijor map.

Native deep links (an app URL scheme) are not set up yet. The same `region` / `src` parsing will work once a scheme is added to `app.json`.

## What is measured (`play_events`)

| Question | Event | Notes |
| --- | --- | --- |
| How many people arrive from each QR? | `app_opened` | `meta.source` = `src` param; `meta.entry` = `link`. |
| How many look at a puzzle? | `explore_opened` | Location card opened; `meta.chainId`. Legacy event name. |
| How many solve one? | `location_completed` | `chain_id`; count distinct players. |
| Where do people get stuck? | `step_viewed`, `answer_wrong`, `hint_used` | Per step. |
| Do they like it? | `player_feedback` | Tester notes today; see the rating item above. |

Zone completion is not logged as its own event. Derive it from `location_completed` against each zone’s location list if needed.

Weekly check (run from `puzzle-dashboard`):

```sql
select date_trunc('week', e.created_at) as week,
       count(*) filter (where event = 'app_opened') as opens,
       count(distinct user_id) filter (where event = 'explore_opened') as lookers,
       count(distinct user_id) filter (where event = 'location_completed') as solvers,
       count(*) filter (where event = 'location_completed') as solves
from play_events e
join regions r on r.id = e.region_id
where r.slug = 'siquijor'
group by 1 order by 1;
```

```sql
select meta->>'source' as source, count(*) as opens
from play_events
where event = 'app_opened'
group by 1 order by 2 desc;
```

## Success metric and review date

- **Review date:** 8 weeks after the port poster goes up. Write the actual date here when it does: ____.
- **Success:** at least **15 players per week** solving one or more locations, averaged over the last 4 weeks, with a good share solving 3 or more.
- **Promising, keep going:** 5-15 solving players per week. Work on placement (more hostels and rentals) before changing the product.
- **Rethink:** under 5 solving players per week despite QR codes being up in the port and at least 5 hostels or rentals.

Do not reopen the concept, add payments, or start another region before the review date.
