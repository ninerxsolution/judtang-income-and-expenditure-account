"use client";

import { useEffect } from "react";

/** Registers /sw.js in production so the app can be installed as a PWA. */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Installability is optional; the app works without a service worker.
    });
  }, []);
  return null;
}
