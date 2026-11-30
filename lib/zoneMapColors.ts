/** High-contrast map colors for Explore zones, keyed by order_index. */
const ZONE_PALETTE = [
  "#c62828", // San Juan
  "#1565c0", // Larena
  "#2e7d32", // Bandilaan
  "#6a1b9a", // Maria
  "#00838f", // Lazi
  "#ef6c00", // South Coast
] as const;

export function zoneColorForOrderIndex(orderIndex: number): string {
  const i = ((orderIndex % ZONE_PALETTE.length) + ZONE_PALETTE.length) % ZONE_PALETTE.length;
  return ZONE_PALETTE[i];
}
