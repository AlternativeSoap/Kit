"use client";

import { useEffect, type RefObject } from "react";

export type SwipeDir = "up" | "down" | "left" | "right";

/**
 * Fire a direction callback after a clear finger swipe on `ref`.
 * Ignores tiny movements so taps still work on the same element.
 */
export function useSwipe(
  ref: RefObject<HTMLElement | null>,
  onSwipe: (dir: SwipeDir) => void,
  threshold = 28,
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let startX = 0;
    let startY = 0;
    let tracking = false;

    const onStart = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      tracking = true;
      startX = e.clientX;
      startY = e.clientY;
    };

    const onEnd = (e: PointerEvent) => {
      if (!tracking) return;
      tracking = false;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const ax = Math.abs(dx);
      const ay = Math.abs(dy);
      if (Math.max(ax, ay) < threshold) return;
      if (ax > ay) onSwipe(dx > 0 ? "right" : "left");
      else onSwipe(dy > 0 ? "down" : "up");
    };

    const onCancel = () => {
      tracking = false;
    };

    el.addEventListener("pointerdown", onStart);
    el.addEventListener("pointerup", onEnd);
    el.addEventListener("pointercancel", onCancel);
    return () => {
      el.removeEventListener("pointerdown", onStart);
      el.removeEventListener("pointerup", onEnd);
      el.removeEventListener("pointercancel", onCancel);
    };
  }, [ref, onSwipe, threshold]);
}
