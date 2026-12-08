/**
 * Idempotent one-off seed: create six Siquijor zones and assign locations
 * from their legacy trail membership (locations on no trail → San Juan).
 *
 * Prefer the linked SQL (service role may lack table grants):
 *   npx supabase db query --linked -f scripts/seed-siquijor-zones.sql
 *
 * This TS path needs SELECT/INSERT/UPDATE on zones + puzzle_chains via
 * SUPABASE_SERVICE_ROLE_KEY in .env.local.
 *
 * Usage: npx tsx scripts/seedSiquijorZones.ts
 */
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const ZONE_SEEDS: { order_index: number; name: string; trailTitle: string }[] = [
  { order_index: 0, name: "San Juan", trailTitle: "San Juan Sunset" },
  { order_index: 1, name: "Larena", trailTitle: "Larena North" },
  { order_index: 2, name: "Bandilaan", trailTitle: "Bandilaan Mysteries" },
  { order_index: 3, name: "Maria", trailTitle: "Maria East" },
  { order_index: 4, name: "Lazi", trailTitle: "Lazi Waterfalls" },
  { order_index: 5, name: "South Coast", trailTitle: "South Quiet Coast" },
];

async function main() {
  const { data: region, error: regionError } = await supabase
    .from("regions")
    .select("id, name")
    .eq("slug", "siquijor")
    .single();
  if (regionError) throw regionError;
  if (!region) throw new Error("Siquijor region not found");

  const { data: existingZones, error: zonesError } = await supabase
    .from("zones")
    .select("id, name, order_index")
    .eq("region_id", region.id);
  if (zonesError) throw zonesError;

  const zoneByName = new Map((existingZones || []).map((z) => [z.name, z]));
  const zoneIdByTrailTitle = new Map<string, string>();

  for (const seed of ZONE_SEEDS) {
    let zone = zoneByName.get(seed.name);
    if (!zone) {
      const { data: created, error: createError } = await supabase
        .from("zones")
        .insert({
          region_id: region.id,
          name: seed.name,
          order_index: seed.order_index,
          ready_to_publish: false,
        })
        .select("id, name, order_index")
        .single();
      if (createError) throw createError;
      zone = created;
      zoneByName.set(seed.name, zone);
      console.log(`Created zone: ${seed.name}`);
    } else if (zone.order_index !== seed.order_index) {
      const { error: orderError } = await supabase
        .from("zones")
        .update({ order_index: seed.order_index })
        .eq("id", zone.id);
      if (orderError) throw orderError;
      console.log(`Updated order_index for ${seed.name} → ${seed.order_index}`);
    } else {
      console.log(`Zone already exists: ${seed.name}`);
    }
    zoneIdByTrailTitle.set(seed.trailTitle, zone.id);
  }

  const sanJuanId = zoneByName.get("San Juan")!.id;

  const { data: trails, error: trailsError } = await supabase
    .from("trails")
    .select("id, title")
    .eq("region_id", region.id);
  if (trailsError) throw trailsError;

  const trailIdToZoneId = new Map<string, string>();
  for (const trail of trails || []) {
    const zoneId = zoneIdByTrailTitle.get(trail.title);
    if (zoneId) trailIdToZoneId.set(trail.id, zoneId);
  }

  const trailIds = [...trailIdToZoneId.keys()];
  const { data: stops, error: stopsError } = trailIds.length
    ? await supabase.from("trail_stops").select("chain_id, trail_id").in("trail_id", trailIds)
    : { data: [], error: null };
  if (stopsError) throw stopsError;

  const chainZoneUpdates = new Map<string, string>();
  for (const stop of stops || []) {
    const zoneId = trailIdToZoneId.get(stop.trail_id);
    if (zoneId) chainZoneUpdates.set(stop.chain_id, zoneId);
  }

  const { data: chains, error: chainsError } = await supabase
    .from("puzzle_chains")
    .select("id, title, zone_id")
    .eq("region_id", region.id);
  if (chainsError) throw chainsError;

  let assignedFromTrail = 0;
  let assignedNoTrail = 0;
  let unchanged = 0;

  for (const chain of chains || []) {
    const fromTrail = chainZoneUpdates.get(chain.id);
    const nextZoneId = fromTrail ?? sanJuanId;
    if (chain.zone_id === nextZoneId) {
      unchanged += 1;
      continue;
    }
    const { error: updateError } = await supabase
      .from("puzzle_chains")
      .update({ zone_id: nextZoneId })
      .eq("id", chain.id);
    if (updateError) throw updateError;
    if (fromTrail) assignedFromTrail += 1;
    else assignedNoTrail += 1;
  }

  console.log(
    JSON.stringify(
      {
        region: region.name,
        zones: ZONE_SEEDS.map((s) => s.name),
        assignedFromTrail,
        assignedNoTrail,
        unchanged,
        totalChains: (chains || []).length,
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
