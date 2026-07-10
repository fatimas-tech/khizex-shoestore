import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductDetails from "@/components/products/ProductDetails";
import RelatedProducts from "@/components/products/RelatedProducts";
import {
  FEATURED_PRODUCTS,
  getProductById,
  getRelatedProducts,
} from "@/lib/products";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return FEATURED_PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(id);

  return (
    <>
      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-zinc-500">
              <li>
                <Link href="/" className="transition-colors hover:text-orange-400">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/#featured"
                  className="transition-colors hover:text-orange-400"
                >
                  Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-zinc-300">{product.name}</li>
            </ol>
          </nav>

          <ProductDetails product={product} />
        </div>
      </section>

      <RelatedProducts products={relatedProducts} />
    </>
  );
}
