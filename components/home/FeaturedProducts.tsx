import Link from "next/link";
import ProductGrid from "@/components/products/ProductGrid";
import { getFeaturedProducts } from "@/lib/products";

export default function FeaturedProducts() {
  const products = getFeaturedProducts();

  return (
    <section id="featured" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
              Curated Selection
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Featured Products
            </h2>
            <p className="mt-3 max-w-xl text-base text-zinc-400">
              Hand-picked styles built for performance, comfort, and everyday
              wear. Find your next favorite pair.
            </p>
          </div>

          <Link
            href="#"
            className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500 transition-colors hover:text-orange-400"
          >
            View All
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </Link>
        </div>

        <div className="mt-12">
          <ProductGrid products={products} />
        </div>
      </div>
    </section>
  );
}
