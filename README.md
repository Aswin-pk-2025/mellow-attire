# Mellow Attire — Frontend

Premium, quiet-luxury fashion storefront + admin dashboard for **Mellow Attire**.
Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer
Motion, Zustand, and TanStack Query. See [`../BRAND_THEME.md`](../BRAND_THEME.md)
and [`../PROJECT_SPEC.md`](../PROJECT_SPEC.md) for design + product specs.

> This phase is **frontend-only**. All data is mocked in `lib/data.ts` and stands
> in for the REST API until the `../backend` (Express + Prisma + PostgreSQL) is built.
> Cart, wishlist, and recently-viewed persist in `localStorage` via Zustand.

## Getting started

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000 (storefront) and http://localhost:3000/admin (dashboard).

## Environment

Copy the provided `.env.local` and adjust:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Business WhatsApp number for checkout redirect (country code, digits only) |
| `NEXT_PUBLIC_API_URL` | Backend REST base (used once the API exists) |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (SEO, sitemap) |

## Structure

```
app/
  (store)/            # storefront (shares header/footer via layout)
    page.tsx          # home — all sections
    products/         # listing (filters, sort, search, infinite scroll) + [slug] detail
    about, contact, cart, wishlist, account, login, register, forgot-password
    privacy-policy, terms, return-policy, shipping-policy
  admin/              # protected admin dashboard (own layout)
    products, categories, brands, orders, customers, reviews, banners, settings
  sitemap.ts, robots.ts, layout.tsx (root), globals.css
components/
  layout/  product/  home/  admin/  auth/  legal/  checkout/  ui/  brand/
lib/        types, utils, whatsapp, data (mock)
store/      cart, wishlist, recently-viewed (Zustand + persist)
```

## Checkout (WhatsApp)

No payment gateway. **Buy Now** / **Checkout** collects customer info and opens a
pre-filled WhatsApp order via `lib/whatsapp.ts` → `https://wa.me/<number>?text=…`.
This is the single seam — swap `buildWhatsAppOrderLink` for a gateway later without
touching callers.

## Highlights

- Light/dark mode (next-themes) with brand tokens from the logo
- Fully responsive, editorial layout, Framer Motion reveals
- SEO: dynamic metadata, Open Graph, JSON-LD product schema, sitemap, robots, breadcrumbs
- Accessible focus states, semantic markup
- Product filters: category, gender, brand, size, color, material, price, rating, availability, discount
- Zustand-persisted cart / wishlist / recently viewed
```
