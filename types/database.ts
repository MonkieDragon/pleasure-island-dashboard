import type { Database } from "@/supabase/types";

export type UUID = string;

type PublicTables = Database["public"]["Tables"];

export type Region = PublicTables["regions"]["Row"];
export type PuzzleChain = PublicTables["puzzle_chains"]["Row"];
export type Treasure = PublicTables["treasures"]["Row"];
export type Trail = PublicTables["trails"]["Row"];
export type TrailStop = PublicTables["trail_stops"]["Row"];
export type TrailImage = PublicTables["trail_images"]["Row"];
export type Zone = PublicTables["zones"]["Row"];
export type PlayerFeedback = PublicTables["player_feedback"]["Row"];
export type PlayEvent = PublicTables["play_events"]["Row"];

export type FeedbackStatus = "new" | "seen" | "resolved";

/** player_feedback row with names embedded for display. */
export type FeedbackItem = PlayerFeedback & {
  regions: { name: string } | null;
  trails: { title: string } | null;
  puzzle_chains: { title: string } | null;
  puzzle_steps: { order_index: number } | null;
};

/** Per-trail player counts derived from play_events (distinct players per stage). */
export type TrailFunnel = {
  started: number;
  completed: number;
  stops: {
    chainId: string;
    title: string;
    optional: boolean;
    reached: number;
    completed: number;
    skipped: number;
    wrongAnswers: number;
    hintsUsed: number;
  }[];
};

export type PuzzleStepRow = PublicTables["puzzle_steps"]["Row"];

export type PuzzleStepType =
  | "info"
  | "text"
  | "qr"
  | "number"
  | "multiple_choice"
  | "interactive";

export function isPuzzleStepType(value: string): value is PuzzleStepType {
  return (
    value === "info" ||
    value === "text" ||
    value === "qr" ||
    value === "number" ||
    value === "multiple_choice" ||
    value === "interactive"
  );
}

/** Location category for authoring + future map icons. */
export type PlaceType =
  | "landmark"
  | "art"
  | "eatery"
  | "bar"
  | "market"
  | "nature"
  | "waterfall"
  | "beach"
  | "viewpoint"
  | "cave"
  | "spring"
  | "religious"
  | "shop"
  | "other";

export const PLACE_TYPES: readonly PlaceType[] = [
  "landmark",
  "art",
  "eatery",
  "bar",
  "market",
  "nature",
  "waterfall",
  "beach",
  "viewpoint",
  "cave",
  "spring",
  "religious",
  "shop",
  "other",
] as const;

export const PLACE_TYPE_LABELS: Record<PlaceType, string> = {
  landmark: "Landmark",
  art: "Art",
  eatery: "Eatery / cafe",
  bar: "Bar",
  market: "Market",
  nature: "Nature",
  waterfall: "Waterfall",
  beach: "Beach",
  viewpoint: "Viewpoint",
  cave: "Cave",
  spring: "Spring / pool",
  religious: "Church / temple",
  shop: "Shop",
  other: "Other",
};

export function isPlaceType(value: string): value is PlaceType {
  return (PLACE_TYPES as readonly string[]).includes(value);
}

export function isQuestionStepType(
  type: PuzzleStepType,
): type is "text" | "number" {
  return type === "text" || type === "number";
}

// --- Interactive step config types ---

export type InteractiveSubtype =
  | "camera_overlay"
  | "symbol_codex"
  | "code_wheel"
  | "jigsaw";

export const INTERACTIVE_SUBTYPES: readonly InteractiveSubtype[] = [
  "camera_overlay",
  "symbol_codex",
  "code_wheel",
  "jigsaw",
] as const;

export const INTERACTIVE_SUBTYPE_LABELS: Record<InteractiveSubtype, string> = {
  camera_overlay: "Camera overlay",
  symbol_codex: "Symbol codex",
  code_wheel: "Code wheel",
  jigsaw: "Jigsaw",
};

export type StepHint = {
  text: string;
  delaySeconds: number;
  image?: string;
};

export function parseStepHint(raw: unknown): StepHint | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const entry = raw[0];
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null;
  const obj = entry as Record<string, unknown>;
  const text = typeof obj.text === "string" ? obj.text : "";
  const delaySeconds =
    typeof obj.delaySeconds === "number" && obj.delaySeconds >= 0
      ? obj.delaySeconds
      : 30;
  const image = typeof obj.image === "string" && obj.image.trim() !== "" ? obj.image : undefined;
  if (text.trim() === "" && !image) return null;
  return { text, delaySeconds, image };
}

export function serializeStepHint(input: {
  text: string;
  delaySeconds: number;
  imagePath?: string | null;
}): StepHint[] | null {
  const text = input.text.trim();
  const image = input.imagePath?.trim() || undefined;
  if (text === "" && !image) return null;
  const delaySeconds =
    Number.isFinite(input.delaySeconds) && input.delaySeconds >= 0
      ? input.delaySeconds
      : 30;
  return [{ text, delaySeconds, ...(image ? { image } : {}) }];
}

export type CameraOverlayConfig = {
  subtype: "camera_overlay";
  overlayImagePath: string;
  referenceImagePath?: string;
  overlayOpacity?: number;
  answerInputMode?: "text" | "number";
};

export type SymbolCodexConfig = {
  subtype: "symbol_codex";
  /** Each entry is a storage object key (image) or a `#rrggbb` hex colour. */
  symbols: string[];
  slotCount: number;
  answerArray: number[];
};

export function isSymbolColor(value: string): boolean {
  return /^#[0-9a-fA-F]{6}$/.test(value);
}

export type CodeWheelConfig = {
  subtype: "code_wheel";
  answerInputMode?: "text" | "number";
};

export type JigsawConfig = {
  subtype: "jigsaw";
  imagePath: string;
  gridSize: number;
};

export type InteractiveConfig =
  | CameraOverlayConfig
  | SymbolCodexConfig
  | CodeWheelConfig
  | JigsawConfig;

export function isInteractiveSubtype(value: string): value is InteractiveSubtype {
  return (INTERACTIVE_SUBTYPES as readonly string[]).includes(value);
}

// DB-derived row type (matches Supabase exactly; `type` is `string` in DB).
export type PuzzleStep = PuzzleStepRow;

export type ChainWithSteps = PuzzleChain & {
  steps: PuzzleStep[];
};
