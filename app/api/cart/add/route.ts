import { NextResponse } from "next/server";
import type { CartItemInput } from "@/types/cart";

/**
 * This route has no real backend/database behind it — the app's actual
 * cart state lives in the Web Worker + IndexedDB on the client
 * (see workers/cart.worker.ts and lib/db/cartDb.ts). It exists purely so
 * "Add to Cart" produces a real network request for the hand-written
 * Service Worker (public/sw.js) to intercept, queue when offline, and
 * retry when connectivity returns.
 */
export async function POST(request: Request): Promise<NextResponse> {
  const item = (await request.json()) as CartItemInput;

  return NextResponse.json({ success: true, item });
}