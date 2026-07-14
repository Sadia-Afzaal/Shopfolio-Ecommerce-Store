# Shopfolio

A clean, modern React storefront built for an internship assignment. Products are
pulled live from [DummyJSON](https://dummyjson.com/products); the cart, checkout,
and order flow are frontend-only and persist in `localStorage`.

## Stack

- React 18 + Vite
- React Router DOM
- Plain CSS (CSS variables for theming, no framework)
- Context API for cart state
- Fetch API for data

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Pages

- **Home** — product grid with search and category filtering
- **Product details** — gallery, quantity picker, add to cart
- **Cart** — quantity controls, remove items, subtotal/total
- **Checkout** — shipping form (UI only), order summary, success flow that clears
  the cart and redirects home

## Notes

- No backend or payment gateway — "Place order" simulates success and clears
  the stored cart.
- Cart contents persist across refreshes via `localStorage`.
