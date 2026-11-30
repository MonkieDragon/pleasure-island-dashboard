-- Persist author-chosen map colour per Explore zone (dashboard markers / legend).

alter table public.zones
  add column if not exists color text;

comment on column public.zones.color is
  'Dashboard map marker colour as #RRGGBB. Null falls back to order_index palette.';

-- Backfill from the dashboard default palette by order_index.
update public.zones z
set color = case (z.order_index % 6 + 6) % 6
  when 0 then '#c62828'
  when 1 then '#1565c0'
  when 2 then '#2e7d32'
  when 3 then '#6a1b9a'
  when 4 then '#00838f'
  else '#ef6c00'
end
where z.color is null;
