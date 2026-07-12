import type { CartItem, QueuedCartAction } from "@/types/cart";

/**
 * Raw IndexedDB persistence layer. No LocalStorage anywhere in this module:
 * LocalStorage is synchronous and blocks the thread it runs on, and it can
 * only store strings, which makes structured objects like cart line items
 * awkward (manual JSON.stringify/parse, no querying, 5MB ceiling shared
 * with everything else on the origin). IndexedDB is asynchronous, stores
 * structured objects natively, and survives refreshes/browser restarts,
 * which is exactly what the cart worker needs.
 *
 * This module is imported by the cart Web Worker (workers/cart.worker.ts),
 * since the worker is the owner of cart state and triggers persistence
 * itself after every mutation. It has no dependency on the DOM, so it is
 * safe to run inside a worker context.
 */

const DB_NAME = "SoleCraft-cart-db";
const DB_VERSION = 1;
const CART_STORE = "cartItems";
const QUEUE_STORE = "offlineQueue";

function openDatabase(): Promise<IDBDatabase> {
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
    request.onerror = () =>
      reject(request.error ?? new Error("Failed to open SoleCraft-cart-db."));
  });
}

function promisifyRequest<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("IndexedDB request failed."));
  });
}

async function withStore<T>(
  storeName: string,
  mode: IDBTransactionMode,
  executor: (store: IDBObjectStore) => Promise<T> | T,
): Promise<T> {
  const db = await openDatabase();

  try {
    const tx = db.transaction(storeName, mode);
    const store = tx.objectStore(storeName);
    const result = await executor(store);

    await new Promise<void>((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () =>
        reject(tx.error ?? new Error("IndexedDB transaction failed."));
      tx.onabort = () =>
        reject(tx.error ?? new Error("IndexedDB transaction aborted."));
    });

    return result;
  } finally {
    db.close();
  }
}

// ---- Cart items ----------------------------------------------------------

export async function loadCartItems(): Promise<CartItem[]> {
  return withStore<CartItem[]>(CART_STORE, "readonly", (store) =>
    promisifyRequest(store.getAll() as IDBRequest<CartItem[]>),
  );
}

/** Replaces the entire persisted cart with the given items (source of truth is the worker's in-memory state). */
export async function saveCartItems(items: CartItem[]): Promise<void> {
  await withStore<void>(CART_STORE, "readwrite", async (store) => {
    await promisifyRequest(store.clear());
    for (const item of items) {
      store.put(item);
    }
  });
}

// ---- Offline action queue --------------------------------------------------
// Schema + CRUD ready for the Service Worker phase. Nothing enqueues to
// this store yet since offline detection isn't implemented in this phase.

export async function enqueueAction(action: QueuedCartAction): Promise<void> {
  await withStore<void>(QUEUE_STORE, "readwrite", (store) => {
    store.put(action);
  });
}

export async function getQueuedActions(): Promise<QueuedCartAction[]> {
  return withStore<QueuedCartAction[]>(QUEUE_STORE, "readonly", (store) =>
    promisifyRequest(store.getAll() as IDBRequest<QueuedCartAction[]>),
  );
}

export async function removeQueuedAction(id: string): Promise<void> {
  await withStore<void>(QUEUE_STORE, "readwrite", (store) => {
    store.delete(id);
  });
}

export async function clearQueuedActions(): Promise<void> {
  await withStore<void>(QUEUE_STORE, "readwrite", async (store) => {
    await promisifyRequest(store.clear());
  });
}