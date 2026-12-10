export function parseBrazilianCurrency(value: string | number | null | undefined): number | null {
  if (typeof value === "number") return Number.isFinite(value) && value >= 0 ? value : null;
  if (typeof value !== "string") return null;
  const cleaned = value.trim().replace(/[^0-9,.-]/g, "");
  if (!cleaned || !/[0-9]/.test(cleaned)) return null;
  let normalized = cleaned;
  if (normalized.includes(",")) normalized = normalized.replace(/\./g, "").replace(",", ".");
  else {
    const parts = normalized.split(".");
    if (parts.length > 2 || (parts.length === 2 && parts[1].length === 3)) normalized = parts.join("");
  }
  const parsed = Number(normalized);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}
function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
export function isMorivaBackup(value: unknown): value is {
  profile: Record<string, unknown> | null;
  items: Array<Record<string, unknown>>;
  products?: Array<Record<string, unknown>>;
  budget?: number;
  monthly?: number;
} {
  if (!isRecord(value) || !("profile" in value) || !Array.isArray(value.items)) return false;
  if (value.profile !== null) {
    if (!isRecord(value.profile)) return false;
    const profile = value.profile;
    if (typeof profile.living !== "string" || typeof profile.type !== "string" ||
        typeof profile.roomCount !== "number" || !Array.isArray(profile.rooms) ||
        !Array.isArray(profile.furniture) || !Array.isArray(profile.utensils)) return false;
    const selections = [...profile.rooms, ...profile.furniture, ...profile.utensils];
    if (!selections.every((entry) => typeof entry === "string")) return false;
  }
  if (value.items.length > 10000) return false;
  for (const item of value.items) {
    if (!isRecord(item) || typeof item.id !== "string" || typeof item.name !== "string" ||
        typeof item.room !== "string" || typeof item.estimate !== "number" ||
        !Number.isFinite(item.estimate) || typeof item.bought !== "boolean") return false;
  }
  if (value.products !== undefined) {
    if (!Array.isArray(value.products) || value.products.length > 10000) return false;
    for (const item of value.products) {
      if (!isRecord(item) || typeof item.id !== "string" || typeof item.name !== "string") return false;
    }
  }
  if (value.roomDetails !== undefined) {
    if (!Array.isArray(value.roomDetails) || value.roomDetails.length > 100) return false;
    for (const room of value.roomDetails) {
      if (!isRecord(room) || typeof room.room !== "string") return false;
      for (const key of ["area", "length", "width", "ceilingHeight", "notes", "photoUrl"]) {
        if (room[key] !== undefined && typeof room[key] !== "string") return false;
      }
    }
  }
  for (const key of ["budget", "monthly"]) {
    if (value[key] !== undefined && (typeof value[key] !== "number" || !Number.isFinite(value[key]))) return false;
  }
  return true;
}
