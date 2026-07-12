"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/products";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";
import AddToCartButton from "@/components/products/AddToCartButton";
import ColorSelector from "@/components/products/ColorSelector";
import ProductViewer3D from "@/components/products/ProductViewer3D";
import QuantitySelector from "@/components/products/QuantitySelector";
import SizeSelector from "@/components/products/SizeSelector";
import StarRating from "@/components/products/StarRating";
import Image from "next/image";

interface ProductDetailsProps {
  product: Product;
  className?: string;
}

export default function ProductDetails({ product, className }: ProductDetailsProps) {
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const hasDiscount =
    product.originalPrice !== undefined &&
    product.originalPrice > product.price;

  const canAddToCart = selectedSize !== null && selectedColor !== null;
  const show3D = product.id === "ks-002";

  function handleAddToCart() {
    if (selectedSize === null || selectedColor === null) {
      return;
    }

    addItem({
      productId: product.id,
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price,
      imageUrl: product.imageUrl,
      imageAlt: product.imageAlt,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
  }

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16",
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
        {show3D ? (
          <ProductViewer3D
            fallbackImageUrl={product.imageUrl}
            fallbackImageAlt={product.imageAlt}
            colorName={selectedColor ?? product.colors[0]}
            className="absolute inset-0"
          />
        ) : (
          <Image
            src={product.imageUrl}
            alt={product.imageAlt}
            fill
            className="object-cover"
          />
        )}

        <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-col gap-2">
          {product.isNew && (
            <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              New
            </span>
          )}
          {hasDiscount && (
            <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              Sale
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col">
        <p className="text-sm font-medium uppercase tracking-wider text-zinc-500">
          {product.brand}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {product.name}
        </h1>
        <p className="mt-2 text-sm capitalize text-zinc-500">{product.category}</p>

        <div className="mt-4">
          <StarRating
            rating={product.rating}
            reviewCount={product.reviewCount}
            size="md"
          />
        </div>

        <div className="mt-6 flex items-baseline gap-3">
          <span className="text-3xl font-bold text-white">
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-lg text-zinc-500 line-through">
              {formatPrice(product.originalPrice!)}
            </span>
          )}
        </div>

        <p className="mt-6 text-base leading-relaxed text-zinc-400">
          {product.description}
        </p>

        <div className="mt-8 space-y-6">
          <SizeSelector
            sizes={product.sizes}
            selectedSize={selectedSize}
            onSelect={setSelectedSize}
          />
          <ColorSelector
            colors={product.colors}
            selectedColor={selectedColor}
            onSelect={setSelectedColor}
          />
          <QuantitySelector quantity={quantity} onChange={setQuantity} />
        </div>

        <div className="mt-8">
          <AddToCartButton disabled={!canAddToCart} onClick={handleAddToCart} />
          {!canAddToCart && (
            <p className="mt-3 text-sm text-zinc-500">
              Please select a size and color to add to cart.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}