"use client";

import { useEffect } from "react";

/**
 * Registers the hand-written Service Worker (public/sw.js) and wires the
 * browser's `online` event to a FLUSH_QUEUE message, which tells the
 * Service Worker to replay any Add-to-Cart actions it queued in IndexedDB
 * while offline. Renders nothing — this is a registration side effect only.
 */
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    navigator.serviceWorker.register("/sw.js").catch((error: unknown) => {
      console.error("Service worker registration failed:", error);
    });

    function flushQueueOnReconnect() {
      navigator.serviceWorker.controller?.postMessage({ type: "FLUSH_QUEUE" });
    }

    window.addEventListener("online", flushQueueOnReconnect);

    return () => {
      window.removeEventListener("online", flushQueueOnReconnect);
    };
  }, []);

  return null;
}