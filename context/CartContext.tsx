"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type {
  CartItem,
  CartItemInput,
  CartTotals,
  CartWorkerRequest,
  CartWorkerResponse,
} from "@/types/cart";

const EMPTY_TOTALS: CartTotals = {
  itemCount: 0,
  subtotal: 0,
  taxAmount: 0,
  total: 0,
};

interface CartContextValue {
  items: CartItem[];
  totals: CartTotals;
  /** False until the worker has hydrated persisted state and replied at least once. */
  isReady: boolean;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: CartItemInput) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const workerRef = useRef<Worker | null>(null);
  const [items, setItems] = useState<CartItem[]>([]);
  const [totals, setTotals] = useState<CartTotals>(EMPTY_TOTALS);
  const [isReady, setIsReady] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const worker = new Worker(
      new URL("../workers/cart.worker.ts", import.meta.url),
      { type: "module" },
    );

    worker.onmessage = (event: MessageEvent<CartWorkerResponse>) => {
      const message = event.data;

      if (message.type === "CART_STATE") {
        setItems(message.payload.items);
        setTotals(message.payload.totals);
        setIsReady(true);
        return;
      }

      // message.type === "ERROR"
      console.error("Cart worker error:", message.payload.message);
    };

    workerRef.current = worker;

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const postToWorker = useCallback((request: CartWorkerRequest) => {
    workerRef.current?.postMessage(request);
  }, []);

  const addItem = useCallback(
    (item: CartItemInput) => {
      postToWorker({ type: "ADD_ITEM", payload: { item } });
      setIsCartOpen(true);

      // The worker (above) is the source of truth for cart state — this
      // fetch is a side effect that exists so the hand-written Service
      // Worker (public/sw.js) has a real network request to intercept. If
      // offline, the Service Worker queues it and responds as if it
      // succeeded; if no Service Worker is controlling the page yet, a
      // failed fetch here is harmless and silently ignored.
      fetch("/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      }).catch(() => {
        // Intentionally ignored — see comment above.
      });
    },
    [postToWorker],
  );

  const removeItem = useCallback(
    (itemId: string) => {
      postToWorker({ type: "REMOVE_ITEM", payload: { itemId } });
    },
    [postToWorker],
  );

  const updateQuantity = useCallback(
    (itemId: string, quantity: number) => {
      postToWorker({
        type: "UPDATE_QUANTITY",
        payload: { itemId, quantity },
      });
    },
    [postToWorker],
  );

  const clearCart = useCallback(() => {
    postToWorker({ type: "CLEAR_CART" });
  }, [postToWorker]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totals,
      isReady,
      isCartOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      totals,
      isReady,
      isCartOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}