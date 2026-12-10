export function parseBrazilianCurrency(value: string | number | null | undefined): number | null {
  if (typeof value === "number") return Number.isFinite(value) && value >= 0 ? value : null;
  if (typeof value !== "string") return null;

  const cleaned = value.trim().replace(/[^0-9,.-]/g, "");
  if (!cleaned || !/[0-9]/.test(cleaned)) return null;

  let normalized = cleaned;
  if (normalized.includes(",")) {
    normalized = normalized.replace(/\./g, "").replace(",", ".");
  } else {
    const parts = normalized.split(".");
    if (parts.length > 2) {
      normalized = parts.join("");
    } else if (parts.length === 2 && parts[1].length === 3) {
      normalized = parts.join("");
    }
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export function isMorivaBackup(value: unknown): value is {
  profile: Record<string, unknown> | null;
  items: Array<Record<string, unknown>>;
  products?: Array<Record<string, unknown>>;
  budget?: number;
  monthly?: number;
} {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const backup = value as Record<string, unknown>;
  if (!("profile" in backup) || !Array.isArray(backup.items)) return false;
  if (backup.profile !== null && (typeof backup.profile !== "object" || Array.isArray(backup.profile))) return false;
  if (backup.items.length > 10000 || !backup.items.every((item) => item && typeof item === "object" && !Array.isArray(item))) return false;
  if (backup.products !== undefined && (!Array.isArray(backup.products) || backup.products.length > 10000 || !backup.products.every((item) => item && typeof item === "object" && !Array.isArray(item)))) return false;
  for (const key of ["budget", "monthly"]) {
    if (backup[key] !== undefined && (typeof backup[key] !== "number" || !Number.isFinite(backup[key]))) return false;
  }
  return true;
}
