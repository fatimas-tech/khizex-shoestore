import type { NavLink } from "@/types/product";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "#featured" },
  { label: "New Arrivals", href: "#featured" },
  { label: "About", href: "#about" },
];

export const FOOTER_LINKS = {
  shop: [
    { label: "All Shoes", href: "#featured" },
    { label: "Running", href: "#featured" },
    { label: "Lifestyle", href: "#featured" },
    { label: "Basketball", href: "#featured" },
  ],
  company: [
    { label: "About SoleCraft", href: "#about" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Sustainability", href: "#" },
  ],
  support: [
    { label: "Contact Us", href: "#" },
    { label: "Size Guide", href: "#" },
    { label: "Shipping", href: "#" },
    { label: "Returns", href: "#" },
  ],
} as const;

export const SITE_NAME = "SoleCraft";

export const SITE_TAGLINE = "Step Into Excellence";
