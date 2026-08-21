# Groove & Co.

A responsive ecommerce storefront built with React, React Router, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. `npm run build` produces a production build in `dist/`.

## What's in here

**Pages / navigation** (`react-router-dom`)
- `/` — home, with category tiles and bestsellers
- `/shop` and `/shop/:category` — browsable, filterable, sortable catalog
- `/product/:id` — full product page with related items (deep-linkable, shareable)
- `/checkout` — shipping form with inline validation; redirects to `/shop` if the
  bag is empty
- `/order-confirmed` — confirmation screen; redirects home if visited directly or
  after a refresh, since the order details only exist in navigation state
- `*` — a real 404 page for bad links/product ids

Deep links work on refresh in dev (Vite's SPA fallback). For static hosting in
production, `public/_redirects` (Netlify) and `vercel.json` (Vercel) are included
so unknown paths still serve `index.html` instead of 404ing — add the equivalent
rewrite rule for whatever host you use.

**Cart** (`src/context/CartContext.jsx`)
- Persisted to `localStorage`, wrapped in try/catch so a full/disabled storage
  quota degrades to an in-memory cart instead of crashing
- Quantities are clamped to each product's `stock` (and a sane per-item max)
- Toasts (`src/context/ToastContext.jsx`) confirm adds and flag out-of-stock
  attempts instead of failing silently

**Images** (`src/components/common/ProductImage.jsx`)
- Real photos with lazy loading, a skeleton state while loading, and a graceful
  fallback to the generated icon art (`ProductArt`) if a URL is missing or fails
  to load — a broken image link never breaks the layout
- Product data currently points at seeded [Lorem Picsum](https://picsum.photos)
  placeholders (`src/data/products.js`); swap `image` for real product photography
  URLs when you have them — nothing else needs to change

**Reliability**
- `ErrorBoundary` catches render errors app-wide with a recoverable fallback
  instead of a blank screen
- Checkout validates required fields + email format inline, with a simulated
  async submit (loading state, disabled double-submit)
- `ScrollToTop` resets scroll position on route change

## Project structure

```
src/
  components/
    common/    ProductImage, ProductArt, Tag, Rating, VinylMark, Breadcrumbs
    layout/    Header, MobileMenu, Footer, Layout, ErrorBoundary, ScrollToTop
    home/      Hero
    shop/      CategoryPills, Controls, ProductCard, ProductGrid
    cart/      CartDrawer, CartItem
  context/     CartContext, ToastContext
  data/        products.js, categories.js
  pages/       Home, Shop, ProductDetail, Checkout, OrderConfirmed, NotFound
  utils/       format.js
  App.jsx      Route definitions
  main.jsx     Providers (ErrorBoundary, Router, Toast, Cart) + entry point
tailwind.config.js  Custom color tokens (ink, paper, amber, stone, line, surface)
```

## Before a real launch

- Swap placeholder images for real product photography
- Replace the simulated checkout `setTimeout` with real payment + order APIs
- Add the equivalent SPA-fallback rewrite for your actual host if it's not
  Netlify or Vercel
- Move `PRODUCTS` from static data into a real backend/CMS
