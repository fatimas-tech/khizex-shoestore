import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/products";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";
import StarRating from "@/components/products/StarRating";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const hasDiscount =
    product.originalPrice !== undefined &&
    product.originalPrice > product.price;

  return (
    <Link
      href={`/products/${product.id}`}
      className={cn("group block", className)}
      aria-label={`View ${product.name}`}
    >
      <article className="relative flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition-all duration-300 hover:border-zinc-700 hover:shadow-xl hover:shadow-orange-500/5">
        <div className="relative aspect-square overflow-hidden bg-zinc-800">
          <Image
            src={product.imageUrl}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute left-3 top-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="rounded-full bg-orange-500 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                New
              </span>
            )}
            {hasDiscount && (
              <span className="rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                Sale
              </span>
            )}
          </div>

          <span className="absolute bottom-3 left-3 right-3 translate-y-2 rounded-lg bg-white/95 py-2.5 text-center text-sm font-semibold text-zinc-900 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Quick View
          </span>
        </div>

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            {product.brand}
          </p>
          <h3 className="mt-1 text-base font-semibold text-white transition-colors group-hover:text-orange-400 sm:text-lg">
            {product.name}
          </h3>
          <p className="mt-1 text-xs capitalize text-zinc-500">
            {product.category}
          </p>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-white">
                {formatPrice(product.price)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-zinc-500 line-through">
                  {formatPrice(product.originalPrice!)}
                </span>
              )}
            </div>
            <StarRating rating={product.rating} />
          </div>

          <p className="mt-2 text-xs text-zinc-500">
            {product.reviewCount.toLocaleString()} reviews
          </p>
        </div>
      </article>
    </Link>
  );
}
