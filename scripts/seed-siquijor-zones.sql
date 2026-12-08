-- Create zones if missing
WITH region AS (
  SELECT id FROM regions WHERE slug = 'siquijor'
),
seeds(order_index, name, trail_title) AS (
  VALUES
    (0, 'San Juan', 'San Juan Sunset'),
    (1, 'Larena', 'Larena North'),
    (2, 'Bandilaan', 'Bandilaan Mysteries'),
    (3, 'Maria', 'Maria East'),
    (4, 'Lazi', 'Lazi Waterfalls'),
    (5, 'South Coast', 'South Quiet Coast')
)
INSERT INTO zones (region_id, name, order_index, ready_to_publish)
SELECT r.id, s.name, s.order_index, false
FROM seeds s CROSS JOIN region r
WHERE NOT EXISTS (
  SELECT 1 FROM zones z WHERE z.region_id = r.id AND z.name = s.name
);

WITH region AS (
  SELECT id FROM regions WHERE slug = 'siquijor'
),
seeds(order_index, name) AS (
  VALUES
    (0, 'San Juan'),
    (1, 'Larena'),
    (2, 'Bandilaan'),
    (3, 'Maria'),
    (4, 'Lazi'),
    (5, 'South Coast')
)
UPDATE zones z
SET order_index = s.order_index
FROM seeds s, region r
WHERE z.region_id = r.id AND z.name = s.name AND z.order_index IS DISTINCT FROM s.order_index;

-- Assign trail stops to zones
WITH region AS (
  SELECT id FROM regions WHERE slug = 'siquijor'
),
seeds(name, trail_title) AS (
  VALUES
    ('San Juan', 'San Juan Sunset'),
    ('Larena', 'Larena North'),
    ('Bandilaan', 'Bandilaan Mysteries'),
    ('Maria', 'Maria East'),
    ('Lazi', 'Lazi Waterfalls'),
    ('South Coast', 'South Quiet Coast')
),
zone_map AS (
  SELECT z.id AS zone_id, s.trail_title
  FROM zones z
  JOIN region r ON r.id = z.region_id
  JOIN seeds s ON s.name = z.name
),
trail_map AS (
  SELECT t.id AS trail_id, zm.zone_id
  FROM trails t
  JOIN region r ON r.id = t.region_id
  JOIN zone_map zm ON zm.trail_title = t.title
)
UPDATE puzzle_chains c
SET zone_id = tm.zone_id
FROM trail_stops ts
JOIN trail_map tm ON tm.trail_id = ts.trail_id
WHERE c.id = ts.chain_id;

-- Locations on no trail (no trail_stops) → San Juan
WITH region AS (
  SELECT id FROM regions WHERE slug = 'siquijor'
),
san_juan AS (
  SELECT z.id FROM zones z JOIN region r ON r.id = z.region_id WHERE z.name = 'San Juan'
)
UPDATE puzzle_chains c
SET zone_id = (SELECT id FROM san_juan)
FROM region r
WHERE c.region_id = r.id
  AND NOT EXISTS (SELECT 1 FROM trail_stops ts WHERE ts.chain_id = c.id);

SELECT z.name, z.order_index, z.ready_to_publish, count(c.id) AS locations
FROM zones z
JOIN regions r ON r.id = z.region_id
LEFT JOIN puzzle_chains c ON c.zone_id = z.id
WHERE r.slug = 'siquijor'
GROUP BY z.name, z.order_index, z.ready_to_publish
ORDER BY z.order_index;
