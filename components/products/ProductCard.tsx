import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/products";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  className?: string;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <svg
        className="h-4 w-4 text-orange-400"
        fill="currentColor"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
      <span className="text-sm font-medium text-zinc-300">{rating.toFixed(1)}</span>
      <span className="sr-only">out of 5 stars</span>
    </div>
  );
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const hasDiscount =
    product.originalPrice !== undefined &&
    product.originalPrice > product.price;

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition-all duration-300 hover:border-zinc-700 hover:shadow-xl hover:shadow-orange-500/5",
        className,
      )}
    >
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

        <button
          type="button"
          className="absolute bottom-3 left-3 right-3 translate-y-2 rounded-lg bg-white/95 py-2.5 text-sm font-semibold text-zinc-900 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-white"
          aria-label={`Quick view ${product.name}`}
        >
          Quick View
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          {product.brand}
        </p>
        <h3 className="mt-1 text-base font-semibold text-white sm:text-lg">
          <Link href="#" className="hover:text-orange-400 transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-xs capitalize text-zinc-500">{product.category}</p>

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
  );
}
