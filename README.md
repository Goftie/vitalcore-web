# Vital Core — Website (Next.js + Tailwind)

Home + DRIVE product page, ported from the approved HTML design (review link: https://claude.ai/artifact/XEDGUPj3Quy8cDh6XKFzf1).

## Stack
- **Next.js 16.5** — App Router, `src/`, Turbopack, Cache Components + Partial Prefetching (scaffold defaults)
- **React 19 · TypeScript**
- **Tailwind CSS v4** — tokens in `src/app/globals.css` (`@theme`), no `tailwind.config`
- Fonts: **Nohemi** (CI headline, `next/font/local`, files unmodified) · **Instrument Sans** (`@fontsource-variable`, self-hosted — the build needs no network)

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the build
npm run lint
```
Node.js 20.9 or newer.

## Pages
| Route | |
|---|---|
| `/` | Home |
| `/products/drive` | DRIVE Creatine (static, from `generateStaticParams`) |
| `/products/<other>` | 404 until the product is added to `src/data/products.ts` |

## Where things live
```
src/
├─ app/
│  ├─ layout.tsx            fonts, SiteProvider, Footer, SearchSheet
│  ├─ page.tsx              Home (hero, products, philosophy, lifestyle)
│  ├─ products/[slug]/      product page
│  ├─ not-found.tsx · icon.svg · globals.css (design tokens)
├─ components/
│  ├─ layout/   Header (overlay | solid), SearchSheet, Footer, SignupForm
│  ├─ home/     ProductRail
│  ├─ product/  ProductTop (gallery + buy box), Accordion
│  ├─ brand/    Logo (wordmark), Lettering (words set in the logo's letters)
│  ├─ ui/       Cta, Marquee, Reveal, SoonLink, icons
│  └─ providers.tsx   cart count · search open · "coming soon" toast
├─ data/products.ts    all copy, catalogue, product details  ← edit content here
├─ lib/brand-glyphs.ts letterforms from the logo (+ drawn U and Y)
└─ assets/             images, Nohemi font files
```

## Design tokens (Tailwind classes)
`bg-orange` `#FD562A` · `bg-orange-700` `#CF3C16` (buttons/small orange text, AA) · `bg-core` `#841000` · `text-charcoal` `#2A2424` · `bg-cream` `#FFFAF8` · `bg-blush` · `font-head` (Nohemi) · `shadow-offset` · `rounded-card` · breakpoint `nav:` = 861px+ (full navigation).

Responsive: phone < 640 (logo left, menu right; search + cart inside the menu, red dot when the cart has items) · tablet 640–860 · desktop ≥ 861.

## Front-end only / still to do
- **Cart, checkout, account** — not built. Cart count is kept in `sessionStorage` for review; links to undesigned pages (BALANCE, Cart, Account, Learn, Blog, FAQs, Shipping, socials) show a "this page isn’t designed yet" toast via `SoonLink` / `Cta href={null}`.
- **Newsletter** — validates in the browser only; connect an email service.
- **Content waiting for the client** (marked `PLACEHOLDER` in `data/products.ts`): How to Use, FAQ 3–5.
- **Confirm with client:** Vitamin B12 is 240 mg per the mockup but the pack label reads 2.4 mcg; B12/Taurine descriptions look swapped.
- **Assets:** hero photo is low-res (720×900 from the mockup); powder photo has a stock watermark — replace with originals.
- `Lettering` only has the letters V I T A L C O R E U Y.

## Deploy
Push to GitHub → import in Vercel (preset Next.js, no environment variables).
