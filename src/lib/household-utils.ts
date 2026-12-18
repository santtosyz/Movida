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
  maintenanceTasks?: Array<{ id:string; title:string; room:string; asset:string; dueDate:string; frequency:string; notes:string; done:boolean; createdAt:string; completedAt?:string; lastCompletedAt?:string }>; 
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
  for (const item of value.items) {
    for (const key of ["category", "condition", "location", "notes", "purchaseDate", "warrantyUntil", "manualUrl", "invoiceUrl"]) {
      if (item[key] !== undefined && typeof item[key] !== "string") return false;
    }
  }
  if (value.products !== undefined) {
    if (!Array.isArray(value.products) || value.products.length > 10000) return false;
    for (const item of value.products) {
      if (!isRecord(item) || typeof item.id !== "string" || typeof item.name !== "string") return false;
      if (item.status !== undefined && typeof item.status !== "string") return false;
      if (item.priceHistory !== undefined) {
        if (!Array.isArray(item.priceHistory) || item.priceHistory.length > 500) return false;
        for (const snapshot of item.priceHistory) {
          if (!isRecord(snapshot) || typeof snapshot.price !== "number" || !Number.isFinite(snapshot.price) ||
              typeof snapshot.checkedAt !== "string" || typeof snapshot.source !== "string") return false;
        }
      }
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
  if (value.maintenanceTasks !== undefined) {
    if (!Array.isArray(value.maintenanceTasks) || value.maintenanceTasks.length > 2000) return false;
    for (const task of value.maintenanceTasks) {
      if (!isRecord(task) || typeof task.id !== "string" || typeof task.title !== "string" ||
          typeof task.room !== "string" || typeof task.asset !== "string" || typeof task.dueDate !== "string" ||
          typeof task.frequency !== "string" || typeof task.notes !== "string" || typeof task.done !== "boolean" ||
          typeof task.createdAt !== "string") return false;
      for (const key of ["completedAt", "lastCompletedAt"]) {
        if (task[key] !== undefined && typeof task[key] !== "string") return false;
      }
    }
  }
  for (const item of value.items) {
    if (item.situation !== undefined && !["have", "buy", "missing"].includes(String(item.situation))) return false;
    if (item.lastPurchasePrice !== undefined && (typeof item.lastPurchasePrice !== "number" || !Number.isFinite(item.lastPurchasePrice) || item.lastPurchasePrice < 0)) return false;
  }
  if (value.purchaseHistory !== undefined) {
    if (!Array.isArray(value.purchaseHistory) || value.purchaseHistory.length > 10000) return false;
    for (const purchase of value.purchaseHistory) {
      if (!isRecord(purchase) || typeof purchase.id !== "string" || !["item", "product"].includes(String(purchase.kind)) ||
          typeof purchase.name !== "string" || typeof purchase.store !== "string" || typeof purchase.date !== "string" ||
          typeof purchase.quantity !== "number" || !Number.isInteger(purchase.quantity) || purchase.quantity < 1 || purchase.quantity > 99 ||
          typeof purchase.unitPrice !== "number" || !Number.isFinite(purchase.unitPrice) || purchase.unitPrice < 0 ||
          typeof purchase.total !== "number" || !Number.isFinite(purchase.total) || purchase.total < 0) return false;
      if (purchase.room !== undefined && typeof purchase.room !== "string") return false;
      if (purchase.itemId !== undefined && typeof purchase.itemId !== "string") return false;
      if (purchase.productId !== undefined && typeof purchase.productId !== "string") return false;
    }
  }
  if (value.activityLog !== undefined) {
    if (!Array.isArray(value.activityLog) || value.activityLog.length > 3000) return false;
    for (const entry of value.activityLog) {
      if (!isRecord(entry) || typeof entry.id !== "string" || typeof entry.title !== "string" ||
          typeof entry.detail !== "string" || typeof entry.createdAt !== "string") return false;
      if (entry.amount !== undefined && (typeof entry.amount !== "number" || !Number.isFinite(entry.amount))) return false;
    }
  }
  for (const key of ["budget", "monthly"]) {
    if (value[key] !== undefined && (typeof value[key] !== "number" || !Number.isFinite(value[key]))) return false;
  }
  return true;
}

export function nextMaintenanceDate(dueDate: string, frequency: string): string | null {
  const months = frequency === "Mensal" ? 1 :
    frequency === "Trimestral" ? 3 :
    frequency === "Semestral" ? 6 :
    frequency === "Anual" ? 12 : 0;
  if (!months || !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) return null;
  const [year, month, day] = dueDate.split("-").map(Number);
  const targetMonth = month - 1 + months;
  const targetYear = year + Math.floor(targetMonth / 12);
  const normalizedMonth = targetMonth % 12;
  const lastDay = new Date(targetYear, normalizedMonth + 1, 0).getDate();
  const date = new Date(targetYear, normalizedMonth, Math.min(day, lastDay));
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}
