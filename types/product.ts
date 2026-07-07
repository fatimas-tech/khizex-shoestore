export type ProductCategory =
  | "running"
  | "lifestyle"
  | "basketball"
  | "training"
  | "skateboarding";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  description: string;
  imageUrl: string;
  imageAlt: string;
  colors: string[];
  sizes: number[];
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}
