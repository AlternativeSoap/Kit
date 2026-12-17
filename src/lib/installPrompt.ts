export const INSTALL_DISMISS_KEY = "kit:install-prompt-dismissed";
/** Do not ask again for this long after Not now. */
export const INSTALL_DISMISS_MS = 1000 * 60 * 60 * 24 * 30;

export type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function isKitInstalled(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(display-mode: standalone)").matches) return true;
  const nav = navigator as Navigator & { standalone?: boolean };
  return Boolean(nav.standalone);
}

export function isMobileBrowser(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(max-width: 639px)").matches) return true;
  if (window.matchMedia("(pointer: coarse)").matches) return true;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
}

export function wasInstallPromptDismissed(): boolean {
  try {
    const raw = window.localStorage.getItem(INSTALL_DISMISS_KEY);
    if (!raw) return false;
    const at = Number(raw);
    if (!Number.isFinite(at)) return true;
    return Date.now() - at < INSTALL_DISMISS_MS;
  } catch {
    return false;
  }
}

export function dismissInstallPrompt(): void {
  try {
    window.localStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
}

export function clearInstallPromptDismiss(): void {
  try {
    window.localStorage.removeItem(INSTALL_DISMISS_KEY);
  } catch {
    /* ignore */
  }
}
