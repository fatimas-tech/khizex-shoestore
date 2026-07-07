import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-500/10 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[calc(100vh-4rem)] items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
              </span>
              Spring Collection 2026
            </p>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Step Into{" "}
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Excellence
              </span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-zinc-400">
              Discover premium footwear engineered for performance and style.
              From the track to the street, Khizex delivers comfort that moves
              with you.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#featured"
                className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-all hover:bg-orange-600 hover:shadow-orange-500/40"
              >
                Shop Collection
              </Link>
              <Link
                href="#about"
                className="inline-flex items-center justify-center rounded-xl border border-zinc-700 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:border-zinc-500 hover:bg-zinc-800"
              >
                Learn More
              </Link>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-zinc-800 pt-8">
              <div>
                <dt className="text-2xl font-bold text-white sm:text-3xl">50+</dt>
                <dd className="mt-1 text-xs text-zinc-500 sm:text-sm">Styles</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold text-white sm:text-3xl">4.8</dt>
                <dd className="mt-1 text-xs text-zinc-500 sm:text-sm">Avg Rating</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold text-white sm:text-3xl">Free</dt>
                <dd className="mt-1 text-xs text-zinc-500 sm:text-sm">Shipping</dd>
              </div>
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-orange-500/10">
              <Image
                src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=900&q=80"
                alt="Premium Khizex sneaker floating on a dark background"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-4 -left-4 rounded-2xl border border-zinc-800 bg-zinc-900/90 p-4 backdrop-blur-sm sm:-left-8">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                Best Seller
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                Air Stride Pro
              </p>
              <p className="text-sm text-orange-400">$149.99</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
