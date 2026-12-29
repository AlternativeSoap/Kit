"use client";

import { useEffect } from "react";

/** Registers the Kit service worker so installed visits can reopen cached pages. */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const base = window.location.pathname.startsWith("/Kit") ? "/Kit" : "";
    void navigator.serviceWorker.register(`${base}/sw.js`, {
      scope: `${base}/`,
    });
  }, []);
  return null;
}
