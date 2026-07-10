import Link from "next/link";

export default function ProductNotFound() {
  return (
    <section className="flex flex-1 items-center justify-center py-24">
      <div className="mx-auto max-w-md px-4 text-center">
        <h1 className="text-3xl font-bold text-white">Product Not Found</h1>
        <p className="mt-4 text-zinc-400">
          The product you are looking for does not exist or may have been
          removed.
        </p>
        <Link
          href="/#featured"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-400"
        >
          Browse Products
        </Link>
      </div>
    </section>
  );
}
