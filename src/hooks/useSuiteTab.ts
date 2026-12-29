"use client";

import { useCallback, useEffect, useState } from "react";

/** Remembers the last suite tab on this device. */
export function useSuiteTab<T extends string>(
  key: string,
  tabs: readonly T[],
  initial: T,
): [T, (next: T) => void] {
  const [tab, setTab] = useState<T>(initial);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(`kit:suite:${key}`);
      if (stored && (tabs as readonly string[]).includes(stored)) {
        setTab(stored as T);
      }
    } catch {
      // ignore
    }
  }, [key, tabs]);

  const update = useCallback(
    (next: T) => {
      setTab(next);
      try {
        localStorage.setItem(`kit:suite:${key}`, next);
      } catch {
        // ignore
      }
    },
    [key],
  );

  return [tab, update];
}
