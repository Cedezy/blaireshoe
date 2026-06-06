# ShoeHub — Premium Footwear E-Commerce

A modern, responsive shoe e-commerce website built as a school project using React, Vite, and Tailwind CSS.

## Features

- **Home Page** — Hero banner, featured categories, products, new arrivals slider, promo banner with countdown, testimonials, newsletter
- **Shop Page** — Sidebar filters (category, brand, size, price, color, ratings), responsive product grid, sorting
- **Product Details** — Image gallery with zoom, size/color selection, tabs (description, specs, reviews)
- **Shopping Cart** — Quantity controls, order summary, checkout flow
- **Dark Mode** — Toggle with persistent preference
- **Animations** — Framer Motion page transitions and hover effects
- **Toast Notifications** — Add to cart, wishlist, and form feedback
- **Search** — Live suggestions in the navbar

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4
- React Router DOM
- Framer Motion
- Lucide React Icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/     # Reusable UI and section components
├── context/        # Cart, wishlist, theme, toast state
├── data/           # Product and category mock data
├── pages/          # Route pages
└── App.jsx         # Router and providers
```

## Color Palette

| Color     | Hex       |
|-----------|-----------|
| Primary   | `#2563EB` |
| Secondary | `#111827` |
| Accent    | `#F59E0B` |
| Background| `#F9FAFB` |

---

School project demo — not a production store.
