/** High-contrast map colors for Explore zones, keyed by order_index. */
const ZONE_PALETTE = [
  "#c62828", // San Juan
  "#1565c0", // Larena
  "#2e7d32", // Bandilaan
  "#6a1b9a", // Maria
  "#00838f", // Lazi
  "#ef6c00", // South Coast
] as const;

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

export function zoneColorForOrderIndex(orderIndex: number): string {
  const i = ((orderIndex % ZONE_PALETTE.length) + ZONE_PALETTE.length) % ZONE_PALETTE.length;
  return ZONE_PALETTE[i];
}

/** Prefer stored zone.color; otherwise the order_index palette. */
export function zoneDisplayColor(zone: {
  color?: string | null;
  order_index: number;
}): string {
  const stored = zone.color?.trim();
  if (stored && HEX_COLOR_RE.test(stored)) return stored;
  return zoneColorForOrderIndex(zone.order_index);
}

export function isZoneHexColor(value: string): boolean {
  return HEX_COLOR_RE.test(value.trim());
}
