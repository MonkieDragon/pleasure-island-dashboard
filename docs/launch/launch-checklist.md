# Siquijor launch checklist

Free launch in Siquijor to find out whether people actually play scooter puzzle adventures. Monetisation, partner perks and new regions wait until the review date below.

## Before launch

- [ ] Content pass done (see `siquijor-content-worksheet.md`): every trail stop and side find has puzzles, place types and highlights are set, every trail is ride-tested.
- [ ] Decide the public web build. `npm run deploy:web` in `pleasure-island` deploys a **test-mode** build: tester note, automatic feedback prompts, every trail unlocked. That is fine for a free soft launch. For a polished public build, export without `EXPO_PUBLIC_TEST_MODE`.
- [ ] Phone check on the deployed build: entry link, next-stop card, Google Maps hand-off, location permission prompt, and the finish screen.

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
| How many start a trail? | `trail_started` | `trail_id`; `meta.replay` |
| How many finish? | `trail_completed` | `meta.scoreTotal` |
| Where do people drop off? | `location_completed` (with `trail_id`) / `step_viewed` | `meta.skipped` on locations |
| Are side finds used? | `explore_opened` (card opened), `location_completed` with `trail_id is null` (solved) | |
| Do they like it? | `player_feedback` rows with `kind = 'rating'` | finish-screen prompt |

Weekly check (run from `puzzle-dashboard`):

```sql
select date_trunc('week', e.created_at) as week,
       count(*) filter (where event = 'app_opened') as opens,
       count(distinct user_id) filter (where event = 'trail_started') as starters,
       count(*) filter (where event = 'trail_completed') as completions,
       count(*) filter (where event = 'location_completed' and trail_id is null) as side_finds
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
- **Success:** at least **15 trail completions per week** on average over the last 4 weeks, and an average trail rating of **4 or more**.
- **Promising, keep going:** 5-15 completions per week, or good ratings but low volume. Work on placement (more hostels and rentals) before changing the product.
- **Rethink:** under 5 completions per week despite QR codes being up in the port and at least 5 hostels or rentals.

Do not reopen the concept, add payments, or start another region before the review date.
