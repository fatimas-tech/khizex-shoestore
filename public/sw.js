// public/sw.js
//
// Hand-written Service Worker — no Workbox, no next-pwa. Plain JS because
// files under /public are served as-is and are NOT run through the
// TypeScript/webpack build, so this cannot import the app's TS modules.
// It duplicates just enough of the IndexedDB schema from lib/db/cartDb.ts
// (same DB name/version/store names) to read and write the same database.
//
// Responsibility: intercept POST /api/cart/add. If the network request
// fails (offline), queue the action in IndexedDB and respond with a
// synthetic "queued" success instead of letting the fetch reject — so the
// UI never sees a network error for an offline Add to Cart. When the page
// reports connectivity is back, it posts a FLUSH_QUEUE message here, which
// replays every queued action against the real endpoint.

const CART_ADD_ENDPOINT = "/api/cart/add";

const DB_NAME = "SoleCraft-cart-db";
const DB_VERSION = 1;
const CART_STORE = "cartItems";
const QUEUE_STORE = "offlineQueue";

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(CART_STORE)) {
        db.createObjectStore(CART_STORE, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(QUEUE_STORE)) {
        db.createObjectStore(QUEUE_STORE, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function promisifyRequest(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function withStore(storeName, mode, executor) {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, mode);
        const store = tx.objectStore(storeName);

        Promise.resolve(executor(store)).then(
          (result) => {
            tx.oncomplete = () => {
              db.close();
              resolve(result);
            };
            tx.onerror = () => {
              db.close();
              reject(tx.error);
            };
          },
          (error) => {
            db.close();
            reject(error);
          },
        );
      }),
  );
}

function enqueueAction(action) {
  return withStore(QUEUE_STORE, "readwrite", (store) => {
    store.put(action);
  });
}

function getQueuedActions() {
  return withStore(QUEUE_STORE, "readonly", (store) =>
    promisifyRequest(store.getAll()),
  );
}

function removeQueuedAction(id) {
  return withStore(QUEUE_STORE, "readwrite", (store) => {
    store.delete(id);
  });
}

function isCartAddRequest(request) {
  const url = new URL(request.url);
  return request.method === "POST" && url.pathname === CART_ADD_ENDPOINT;
}

async function handleCartAdd(request) {
  const requestForQueue = request.clone();

  try {
    // Try the real network first — online happy path.
    return await fetch(request);
  } catch (networkError) {
    // Offline (or the network is otherwise unreachable). Queue the action
    // instead of letting the page see a failed fetch.
    const item = await requestForQueue.json().catch(() => null);

    await enqueueAction({
      id: `queued-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      request: { type: "ADD_ITEM", payload: { item } },
      queuedAt: Date.now(),
    });

    return new Response(JSON.stringify({ queued: true, offline: true }), {
      status: 202,
      headers: { "Content-Type": "application/json" },
    });
  }
}

async function flushQueue() {
  const queued = await getQueuedActions();

  for (const action of queued) {
    const item =
      action.request && action.request.type === "ADD_ITEM"
        ? action.request.payload.item
        : null;

    if (!item) {
      await removeQueuedAction(action.id);
      continue;
    }

    try {
      const response = await fetch(CART_ADD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });

      if (response.ok) {
        await removeQueuedAction(action.id);
      }
    } catch (stillOfflineError) {
      // Connection dropped again mid-flush — stop and leave the rest
      // queued for the next online event.
      break;
    }
  }
}

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  if (!isCartAddRequest(event.request)) {
    return; // not our concern — let the browser handle it normally
  }

  event.respondWith(handleCartAdd(event.request));
});

// Triggered by the page's `online` event (see ServiceWorkerRegister.tsx).
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "FLUSH_QUEUE") {
    event.waitUntil(flushQueue());
  }
});

// Best-effort Background Sync support where the browser has it. Not relied
// on as the only retry path since support isn't universal — the `online`
// message above is the primary, guaranteed mechanism.
self.addEventListener("sync", (event) => {
  if (event.tag === "flush-cart-queue") {
    event.waitUntil(flushQueue());
  }
});