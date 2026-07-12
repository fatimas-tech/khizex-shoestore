import FeaturedProducts from "@/components/home/FeaturedProducts";
import HeroSection from "@/components/home/HeroSection";
import { SITE_NAME } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />

      <section id="about" className="border-t border-zinc-800 bg-zinc-900/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
              About {SITE_NAME}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built for Every Step
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-zinc-400">
              At SoleCraft, we believe great shoes should empower every journey.
              Our designs blend cutting-edge materials with timeless aesthetics,
              delivering footwear that performs as good as it looks — whether
              you are chasing a personal best or exploring the city.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {[
              {
                title: "Premium Materials",
                description:
                  "Sourced from trusted suppliers for durability, breathability, and all-day comfort.",
              },
              {
                title: "Performance Driven",
                description:
                  "Every silhouette is tested for support, grip, and responsiveness across real conditions.",
              },
              {
                title: "Sustainable Future",
                description:
                  "Committed to reducing waste through responsible manufacturing and recyclable packaging.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-center sm:text-left"
              >
                <h3 className="text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
