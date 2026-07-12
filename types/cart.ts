import type { ProductCategory } from "@/types/product";

/**
 * A single line item as stored inside the cart worker's state.
 * `id` is a derived composite key (productId + size + color) so the same
 * product in a different size/color is tracked as a distinct line item.
 */
export interface CartItem {
  id: string;
  productId: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  imageUrl: string;
  imageAlt: string;
  size: number;
  color: string;
  quantity: number;
}

/**
 * The shape the UI sends when adding an item. Everything except the
 * derived `id`, which the worker computes itself.
 */
export type CartItemInput = Omit<CartItem, "id">;

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  taxAmount: number;
  total: number;
}

/**
 * Messages the main thread sends to the cart worker.
 * Discriminated union on `type` so the worker's switch statement is
 * exhaustively checked by TypeScript.
 */
export type CartWorkerRequest =
  | { type: "ADD_ITEM"; payload: { item: CartItemInput } }
  | { type: "REMOVE_ITEM"; payload: { itemId: string } }
  | { type: "UPDATE_QUANTITY"; payload: { itemId: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "CALCULATE_TOTAL" };

/**
 * Messages the cart worker sends back to the main thread.
 */
export type CartWorkerResponse =
  | { type: "CART_STATE"; payload: { items: CartItem[]; totals: CartTotals } }
  | { type: "ERROR"; payload: { message: string } };

/**
 * A cart mutation stored in the IndexedDB offline queue while the app is
 * offline. Not populated yet — this schema exists so the Service Worker
 * phase can start writing to it without another migration.
 */
export interface QueuedCartAction {
  id: string;
  request: CartWorkerRequest;
  queuedAt: number;
}