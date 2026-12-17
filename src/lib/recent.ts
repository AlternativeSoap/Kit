const STORAGE_KEY = "kit:recent";
const ENABLED_KEY = "kit:recentEnabled";
const MAX_RECENT = 8;

function notifyRecentChanged(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("kit:personal-changed"));
}

export function isRecentEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const raw = window.localStorage.getItem(ENABLED_KEY);
    if (raw === null) return true;
    return raw !== "0" && raw !== "false";
  } catch {
    return true;
  }
}

export function setRecentEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ENABLED_KEY, enabled ? "1" : "0");
  } catch {
    // Ignore quota / private mode failures.
  }
  notifyRecentChanged();
}

export function getRecentSlugs(): string[] {
  if (typeof window === "undefined") return [];
  if (!isRecentEnabled()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Migrate from the previous Grej key if present.
      const legacy = window.localStorage.getItem("grej:recent");
      if (legacy) {
        window.localStorage.setItem(STORAGE_KEY, legacy);
        return JSON.parse(legacy) as string[];
      }
      return [];
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

/** Raw list even when the feature is disabled (for settings UI). */
export function getStoredRecentSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

export function pushRecentSlug(slug: string): string[] {
  if (!isRecentEnabled()) return getRecentSlugs();
  const next = [
    slug,
    ...getStoredRecentSlugs().filter((item) => item !== slug),
  ].slice(0, MAX_RECENT);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota / private mode failures.
  }
  return next;
}

export function removeRecentSlug(slug: string): string[] {
  const next = getStoredRecentSlugs().filter((item) => item !== slug);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore quota / private mode failures.
  }
  notifyRecentChanged();
  return next;
}

export function clearRecentSlugs(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem("grej:recent");
  } catch {
    // ignore
  }
  notifyRecentChanged();
}
