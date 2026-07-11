# SoleCraft Shoe Store

A modern e-commerce frontend built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**. This project serves as an internship assignment for Khizex, demonstrating clean architecture, reusable components, and production-quality UI patterns.

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/) (strict mode)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [ESLint](https://eslint.org/)

## Getting Started

### Prerequisites

- Node.js 18.18 or later
- npm, yarn, or pnpm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
├── app/                    # Next.js App Router pages and layouts
│   ├── layout.tsx          # Root layout with Navbar and Footer
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles and Tailwind imports
├── components/
│   ├── home/               # Homepage-specific sections
│   │   ├── HeroSection.tsx
│   │   └── FeaturedProducts.tsx
│   ├── layout/             # Shared layout components
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── products/           # Reusable product UI
│       ├── ProductCard.tsx
│       └── ProductGrid.tsx
├── hooks/                  # Custom React hooks
│   └── useMediaQuery.ts
├── lib/                    # Utilities and data
│   ├── constants.ts        # Site-wide constants and nav links
│   ├── products.ts         # Mock product data
│   └── utils.ts            # Helper functions
├── types/                  # TypeScript type definitions
│   └── product.ts
└── public/                 # Static assets
```

## Phase 1 — Foundation (Current)

- Project scaffolding and configuration
- Responsive navbar with mobile menu
- Hero section with call-to-action
- Featured products grid with product cards
- Footer with newsletter signup
- Mock shoe product data
- Fully responsive design

## Upcoming Phases

Future phases may include:

- Product detail pages
- Shopping cart and checkout
- State management
- Offline support (Service Worker, IndexedDB)
- 3D product previews (Three.js)
- Advanced filtering and search

## License

Private — Khizex Internship Assignment
