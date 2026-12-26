# VECTR // 213 — Algerian Techwear, Nike Tech & TN Drop Vault

Production-grade e-commerce storefront built for the Algerian streetwear market, specializing in **Authentic European Caba Nike Air Max Plus (TN)** drops, **Nike Tech Fleece** sets, and **3L Tactical Techwear** with **Cash on Delivery (COD) across all 58 Wilayas** and **DZD pricing**.

## Tech Stack

- **Framework:** React 19 + Vite 8 + TypeScript 5.9 (strict mode)
- **Styling:** Tailwind CSS v4 using **CSS Logical Properties exclusively** (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `border-s`) for automatic `EN` / `FR` / `AR` (`dir="rtl"`) layout mirroring
- **Motion:** GSAP + `@gsap/react` (`useGSAP`, `ScrollTrigger`, `gsap.matchMedia()`) + pure CSS `@keyframes` seamless marquee
- **Accessible Primitives:** Radix UI (`Dialog`, `DropdownMenu`, `Tabs`, `Select`, `Accordion`)
- **Single Content Source:** `src/data/products.ts` drives the catalog, quick-view, exploded anatomy layers, tear-away fit bundles, and cart/checkout DZD math

## Commands

```bash
npm run dev        # Start local dev server
npm run typecheck  # Run strict TypeScript check (tsc --noEmit)
npm run build      # Typecheck + build optimized production bundle
npm run preview    # Preview production bundle locally
```

## Key Features

- **Filterable Vault Grid:** Tactical Ripstop Pocket Reveal size selector, Overlapping Die-Cut Stickers, 3D `SPEC FLIP` Technical Passport back face, and Quick-View Modal.
- **Interactive Exploded View ("Anatomy of the Fit"):** Range slider + scroll-linked GSAP choreography separating 4 CAD layers for the **Nike TN Air Max Plus** and **VECTR 3L Stormproof Shell** (with Radix Accordion mobile fallback `< 768px` and `prefers-reduced-motion: reduce` support).
- **Tear-Away Full-Fit Bundle Tickets:** 3 perforated passes (`PASS 01`–`PASS 03`) with per-piece size selection and tear-away stub micro-animation.
- **Slide-Over Cart & 58-Wilaya COD Checkout:** Promo code `DZ213` (`-1,000 DZD`), live Yalidine / ZR Express `Stop-Desk` (`450–750 DZD`) & `Home Delivery` (`700–1,100 DZD`) tariffs across `01 Adrar` to `58 El Meniaa`, Algerian `05`/`06`/`07` phone validation, `#V213-XXXX` COD receipt, and pre-filled WhatsApp order dispatch.