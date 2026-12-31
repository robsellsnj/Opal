export type PhotoName =
  | "hero"
  | "front"
  | "path"
  | "living"
  | "living-pool"
  | "living-wide"
  | "kitchen"
  | "palm-bed"
  | "blue-bed"
  | "twins"
  | "dining";

export const photoSize: Record<PhotoName, { width: number; height: number }> = {
  hero: { width: 1600, height: 1067 },
  front: { width: 1600, height: 1067 },
  path: { width: 1600, height: 1067 },
  living: { width: 1600, height: 1067 },
  "living-pool": { width: 1600, height: 893 },
  "living-wide": { width: 1600, height: 1067 },
  kitchen: { width: 1600, height: 1195 },
  "palm-bed": { width: 1600, height: 1067 },
  "blue-bed": { width: 1600, height: 1195 },
  twins: { width: 1600, height: 1195 },
  dining: { width: 1600, height: 1067 },
};

export const photoWidths = [640, 960, 1280, 1600] as const;
