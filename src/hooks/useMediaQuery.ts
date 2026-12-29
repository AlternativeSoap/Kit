"use client";

import { useSyncExternalStore } from "react";

function subscribeMedia(query: string, onStoreChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

/** Client media query. Server snapshot is false; the first client render reads the real value. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onStoreChange) => subscribeMedia(query, onStoreChange),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Phone / small tablet layout used by search overlays and chrome. */
export function useIsPhoneLayout(): boolean {
  return useMediaQuery("(max-width: 639px)");
}

/** Mouse / trackpad primary pointer (desktop). */
export function useIsFinePointer(): boolean {
  return useMediaQuery("(pointer: fine)");
}
