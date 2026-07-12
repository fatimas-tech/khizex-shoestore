# SoleCraft Shoe Store

A modern e-commerce frontend built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**. This project serves as an internship assignment for Khizex as a Frontend Developer Intern, demonstrating clean architecture, reusable components, and production-quality UI patterns.


This project demonstrates a responsive shopping experience with an interactive product catalog, product detail pages, offline-ready shopping cart, Web Worker architecture, IndexedDB persistence, Service Worker support, and an interactive 3D product viewer.

---

## Features

### Product Catalog
- Responsive homepage
- Featured products section
- Individual product pages
- Product ratings
- Product descriptions
- Related products
- Size selection
- Color selection
- Quantity selector

### Shopping Cart
- Add products to cart
- Update quantities
- Remove individual items
- Clear cart
- Live cart totals
- Cart badge in navigation
- Slide-out cart drawer

### Offline Support
- Hand-written Service Worker
- Offline add-to-cart support
- Automatic synchronization when online
- IndexedDB storage
- Persistent cart after refresh

### Performance
- Web Worker for cart calculations
- Lazy-loaded 3D viewer
- Static Site Generation (SSG)
- Optimized images
- Responsive design

### 3D Product Viewer
- Interactive 3D shoe preview
- Mouse rotation
- Zoom controls
- Automatic fallback image when WebGL is unavailable

---

## Technologies Used

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- React Three Fiber
- Three.js
- React Three Drei
- IndexedDB
- Web Workers
- Service Workers

---

## Project Structure

```
app/
components/
context/
hooks/
lib/
public/
types/
workers/
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/fatimas-tech/khizex-shoestore.git
```

Install dependencies

```bash
npm install
```

Run locally

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

## Key Technical Features

### Web Worker

A dedicated Web Worker handles cart operations including:

- Add item
- Remove item
- Update quantity
- Calculate totals
- Persist cart state

This keeps cart calculations off the main UI thread.

---

### IndexedDB

The application uses IndexedDB instead of LocalStorage to provide:

- Persistent cart storage
- Offline capability
- Larger storage capacity
- Structured data storage

---

### Service Worker

A custom Service Worker provides:

- Offline support
- Request interception
- Offline action queue
- Automatic synchronization

---

### 3D Viewer

The product viewer uses React Three Fiber and Three.js to render an interactive 3D shoe model.

Features include:

- Orbit controls
- Zoom
- Lazy loading
- WebGL detection
- Static image fallback

---

## Future Improvements

- User authentication
- Wishlist
- Checkout and payment gateway
- Order history
- Product search
- Product filtering
- Multiple 3D product models
- Backend integration

---

## Author

Fatima Abu Bakar

BS Software Engineering

GitHub:
https://github.com/fatimas-tech

---

## License

This project was developed for educational purposes.
