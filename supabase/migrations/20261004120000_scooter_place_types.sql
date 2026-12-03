-- place_type: add scooter-trail categories so trail detail can summarise stop types
-- ("2 waterfalls, a viewpoint and a cafe") without spoiling which stops they are.

alter table public.puzzle_chains
  drop constraint if exists puzzle_chains_place_type_chk;

alter table public.puzzle_chains
  add constraint puzzle_chains_place_type_chk
  check (
    place_type in (
      'landmark',
      'art',
      'eatery',
      'bar',
      'market',
      'nature',
      'waterfall',
      'beach',
      'viewpoint',
      'cave',
      'spring',
      'religious',
      'shop',
      'other'
    )
  );
