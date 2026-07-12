import { loadCartItems, saveCartItems } from "@/lib/db/cartDb";
import type {
  CartItem,
  CartItemInput,
  CartTotals,
  CartWorkerRequest,
  CartWorkerResponse,
} from "@/types/cart";

export {};

/**
 * This worker is the single source of truth for cart state. The main
 * thread never mutates cart data directly — it only sends typed requests
 * and reacts to CART_STATE broadcasts. This keeps price/tax/total math
 * (and, later, offline-queue replay) off the UI thread entirely.
 *
 * `self` is typed narrowly here instead of pulling in the "webworker" lib
 * (which would conflict with the "dom" lib already configured in
 * tsconfig.json for the rest of the app).
 */
interface CartWorkerScope {
  postMessage: (message: CartWorkerResponse) => void;
  addEventListener: (
    type: "message",
    listener: (event: MessageEvent<CartWorkerRequest>) => void,
  ) => void;
}

const ctx = self as unknown as CartWorkerScope;

const TAX_RATE = 0.08;

let cartItems: CartItem[] = [];
let isHydrated = false;
const pendingRequests: CartWorkerRequest[] = [];

function buildItemId(productId: string, size: number, color: string): string {
  return `${productId}-${size}-${color}`;
}

function roundToCents(value: number): number {
  return Math.round(value * 100) / 100;
}

function calculateTotals(items: CartItem[]): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const taxAmount = subtotal * TAX_RATE;

  return {
    itemCount,
    subtotal: roundToCents(subtotal),
    taxAmount: roundToCents(taxAmount),
    total: roundToCents(subtotal + taxAmount),
  };
}

function broadcastState(): void {
  ctx.postMessage({
    type: "CART_STATE",
    payload: { items: cartItems, totals: calculateTotals(cartItems) },
  });
}

function persistCart(): void {
  saveCartItems(cartItems).catch(() => {
    ctx.postMessage({
      type: "ERROR",
      payload: { message: "Failed to save cart to IndexedDB." },
    });
  });
}

/** Broadcast the new state to the UI immediately, then persist in the background. */
function commit(): void {
  broadcastState();
  persistCart();
}

function handleAddItem(item: CartItemInput): void {
  if (item.quantity < 1) {
    ctx.postMessage({
      type: "ERROR",
      payload: { message: "Quantity must be at least 1." },
    });
    return;
  }

  const id = buildItemId(item.productId, item.size, item.color);
  const existingIndex = cartItems.findIndex(
    (cartItem) => cartItem.id === id,
  );

  if (existingIndex === -1) {
    cartItems = [...cartItems, { ...item, id }];
  } else {
    const existing = cartItems[existingIndex];
    cartItems = cartItems.map((cartItem, index) =>
      index === existingIndex
        ? { ...cartItem, quantity: existing.quantity + item.quantity }
        : cartItem,
    );
  }

  commit();
}

function handleRemoveItem(itemId: string): void {
  cartItems = cartItems.filter((item) => item.id !== itemId);
  commit();
}

function handleUpdateQuantity(itemId: string, quantity: number): void {
  if (quantity < 1) {
    cartItems = cartItems.filter((item) => item.id !== itemId);
  } else {
    cartItems = cartItems.map((item) =>
      item.id === itemId ? { ...item, quantity } : item,
    );
  }

  commit();
}

function handleClearCart(): void {
  cartItems = [];
  commit();
}

function processRequest(message: CartWorkerRequest): void {
  switch (message.type) {
    case "ADD_ITEM":
      handleAddItem(message.payload.item);
      break;
    case "REMOVE_ITEM":
      handleRemoveItem(message.payload.itemId);
      break;
    case "UPDATE_QUANTITY":
      handleUpdateQuantity(message.payload.itemId, message.payload.quantity);
      break;
    case "CLEAR_CART":
      handleClearCart();
      break;
    case "CALCULATE_TOTAL":
      broadcastState();
      break;
    default: {
      const exhaustiveCheck: never = message;
      throw new Error(
        `Unhandled cart worker message: ${JSON.stringify(exhaustiveCheck)}`,
      );
    }
  }
}

async function hydrate(): Promise<void> {
  try {
    cartItems = await loadCartItems();
  } catch {
    ctx.postMessage({
      type: "ERROR",
      payload: { message: "Failed to load persisted cart from IndexedDB." },
    });
  } finally {
    isHydrated = true;
    broadcastState();

    for (const request of pendingRequests.splice(0)) {
      processRequest(request);
    }
  }
}

ctx.addEventListener("message", (event) => {
  const message = event.data;

  if (!isHydrated) {
    pendingRequests.push(message);
    return;
  }

  processRequest(message);
});

void hydrate();