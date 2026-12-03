-- Player app logs app_opened when launched from a region entry link / QR code
-- (meta: { entry, source }), so launch placements can be measured.

alter table public.play_events
  drop constraint if exists play_events_event_chk;

alter table public.play_events
  add constraint play_events_event_chk
  check (event in (
    'trail_started',
    'step_viewed',
    'answer_wrong',
    'hint_used',
    'location_completed',
    'trail_completed',
    'explore_opened',
    'app_opened'
  ));
