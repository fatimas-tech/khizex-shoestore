import type { Product } from "@/types/product";

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: "ks-001",
    name: "Air Stride Pro",
    brand: "SoleCraft",
    category: "running",
    price: 3000,
    originalPrice: 3500,
    description:
      "Lightweight performance runner with responsive cushioning and breathable mesh upper.",
    imageUrl:
      "/images/shoe2.jpg",
    imageAlt: "Red running shoe with white sole on a vibrant background",
    colors: ["Red", "Black", "White"],
    sizes: [7, 8, 9, 10, 11, 12],
    rating: 4.8,
    reviewCount: 324,
    isNew: true,
    isFeatured: true,
  },
  {
    id: "ks-002",
    name: "Urban Classic Low",
    brand: "SoleCraft",
    category: "lifestyle",
    price: 2800,
    description:
      "Everyday sneaker with premium leather accents and a timeless silhouette.",
    imageUrl:
      "/images/shoe7.png",
    imageAlt: "White and green lifestyle sneaker",
    colors: ["White", "Navy", "Grey"],
    sizes: [6, 7, 8, 9, 10, 11],
    rating: 4.6,
    reviewCount: 512,
    isFeatured: true,
  },
  {
    id: "ks-003",
    name: "Court Dominator X",
    brand: "SoleCraft",
    category: "basketball",
    price: 4000,
    description:
      "High-top basketball shoe engineered for explosive lateral movement and ankle support.",
    imageUrl:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80",
    imageAlt: "Black high-top basketball shoe",
    colors: ["Black", "Red", "Gold"],
    sizes: [8, 9, 10, 11, 12, 13],
    rating: 4.9,
    reviewCount: 198,
    isNew: true,
    isFeatured: true,
  },
  {
    id: "ks-004",
    name: "Flex Trainer 360",
    brand: "SoleCraft",
    category: "training",
    price: 2500,
    originalPrice: 2800,
    description:
      "Versatile cross-trainer with multi-directional grip and stable heel counter.",
    imageUrl:
      "/images/shoe5.jpg",
    imageAlt: "Grey training shoe on a neutral background",
    colors: ["Grey", "Blue", "Black"],
    sizes: [7, 8, 9, 10, 11],
    rating: 4.5,
    reviewCount: 276,
    isFeatured: true,
  },
  {
    id: "ks-005",
    name: "Street Glide SB",
    brand: "SoleCraft",
    category: "skateboarding",
    price: 2000,
    description:
      "Durable suede upper with reinforced ollie patch and vulcanized sole for board feel.",
    imageUrl:
      "/images/shoe4.jpg",
    imageAlt: "Black and white skate shoe",
    colors: ["Black", "White", "Olive"],
    sizes: [7, 8, 9, 10, 11, 12],
    rating: 4.7,
    reviewCount: 143,
    isFeatured: true,
  },
  {
    id: "ks-006",
    name: "Velocity Boost Elite",
    brand: "SoleCraft",
    category: "running",
    price: 3200,
    description:
      "Race-day shoe with carbon-infused plate and energy-return foam for maximum speed.",
    imageUrl:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80",
    imageAlt: "Neon green and black performance running shoe",
    colors: ["Neon Green", "Black"],
    sizes: [8, 9, 10, 11, 12],
    rating: 4.9,
    reviewCount: 89,
    isNew: true,
    isFeatured: true,
  },
];

export function getAllProducts(): Product[] {
  return FEATURED_PRODUCTS;
}

export function getFeaturedProducts(): Product[] {
  return FEATURED_PRODUCTS.filter((product) => product.isFeatured);
}

export function getProductById(id: string): Product | undefined {
  return FEATURED_PRODUCTS.find((product) => product.id === id);
}

export function getRelatedProducts(
  productId: string,
  limit = 3,
): Product[] {
  const product = getProductById(productId);
  if (!product) {
    return [];
  }

  return FEATURED_PRODUCTS.filter(
    (item) => item.id !== productId && item.category === product.category,
  ).slice(0, limit);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "PKR",
  }).format(price);
}
