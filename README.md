# No Onions Storefront

A custom premium T-shirt ecommerce storefront built with Next.js App Router, React, TypeScript and Tailwind CSS. No Shopify, no Liquid, no WooCommerce.

The MVP uses local TypeScript product data and a browser-local cart. Payments are intentionally disabled for now, with TODO comments in the cart/product UI for a later Stripe Checkout integration.

## Product Strategy

The Core Tee is the flagship product and appears first across the storefront.

| Product | Blank | GSM | Fit | Price |
| --- | --- | --- | --- | --- |
| Core Tee | Econscious EC1000 | 186 | Organic refined fit | £45 |
| Entry Tee | Bella + Canvas 3001 | 142 | Soft refined fit | £39 |
| Premium Tee | Gildan 5000 Heavy Cotton | 180 | Classic heavyweight fit | £55 |

Colours: White and Black.

Entry is available XS-XXL. Core and Premium are available S-XXL.

## Pages

- Home
- Shop
- Product pages for each tee
- About
- Fit Guide
- Fabric & Care
- Shipping & Returns
- Contact
- Privacy Policy
- Terms
- Cart

## Local Setup

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment

Only the public site URL is needed for the MVP:

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Architecture

- Product data: `lib/products.ts`
- Local cart state: `components/cart-provider.tsx`
- Product selector: `components/ProductSelector.tsx`
- Product cards: `components/PricingCards.tsx`
- Comparison table: `components/ComparisonTable.tsx`
- Cart drawer: `components/cart-drawer.tsx`

## Payment Later

Stripe Checkout is intentionally not active in this MVP. When ready:

1. Add Stripe dependency and server-side checkout route.
2. Validate product, colour, size and price on the server.
3. Redirect from cart to Stripe Checkout.
4. Add webhook handling for paid orders.
5. Add fulfilment only after sample approval and final operational decisions.

## Deploy To Vercel

1. Push the repo to GitHub.
2. Import it into Vercel.
3. Add `NEXT_PUBLIC_SITE_URL` in Vercel environment variables.
4. Deploy.

The storefront is static/server-rendered where appropriate and ready for a simple Vercel deployment.
