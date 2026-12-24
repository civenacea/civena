# CIVENA ENERGY — Corporate Website

Corporate energy website for **CIVENA ENERGY** — *Energy Beyond Boundaries.*  
Built with Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion and Leaflet.

## Quick start

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
pnpm start    # serve production build
```

## Structure

```
app/
  page.tsx                     Homepage (hero, intro, business grid, Gulf map, value chain, sustainability, insights, leadership, CTA)
  business/                    Business areas index + /business/[slug] (8 areas)
  regional-markets/            Persian Gulf markets index + /regional-markets/[slug] (8 countries)
  insights/                    Insights index (category filters) + /insights/[slug] (20 articles)
  about/ leadership/ sustainability/ contact/
  privacy-policy/ terms/       Legal pages
  api/contact/route.ts         Contact form handler (validation, honeypot, rate limiting, Resend email)
  sitemap.ts robots.ts icon.svg apple-icon.png opengraph-image.tsx not-found.tsx
components/
  home/                        Homepage sections + interactive Persian Gulf map (Leaflet)
  brand/logo.tsx               Inline SVG brand mark + wordmark
  site-header.tsx              Sticky navigation with desktop dropdowns + mobile menu
  site-footer.tsx              Sitemap-style footer and legal/disclosure notes
  content-sections.tsx         Shared renderer for article/business/market content blocks
  contact-form.tsx             Accessible client-side form with inline validation
lib/
  site.ts                      Brand constants, navigation, inquiry types
  seo.ts                       Metadata builder + JSON-LD (Organization, WebSite, Breadcrumb, Article, FAQ, Person)
  content/                     Typed content library
    business.ts                8 business areas
    markets.ts                 8 regional market profiles (reference data + map coordinates)
    articles/                  20 insight articles in 4 topical files + helpers
public/images/                 Generated editorial imagery (WebP, optimised)
```

### Editing content

All business, market and insight content lives in `lib/content/` as typed data (`lib/content/types.ts`). Add or edit entries there; routes, sitemap, navigation dropdowns, related links and schema markup are generated automatically.

- Business area: add an entry to `businessAreas` in `lib/content/business.ts`.
- Market: add an entry to `regionalMarkets` in `lib/content/markets.ts` (including map coordinates and pins).
- Article: add an entry to one of the files in `lib/content/articles/` and include its slug in any `related` arrays.
- Update `marketsUpdated` when reviewing market reference facts.

## Environment variables

Copy `.env.example` to `.env.local` for local development. All are optional for viewing the site.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Enables email delivery for the contact form via Resend. |
| `CONTACT_FROM_EMAIL` | Verified sender, e.g. `CIVENA ENERGY Website <website@civena.ir>`. Required for delivery. |
| `CONTACT_TO_EMAIL` | Recipient for inquiries. Defaults to `contact.civena@gmail.com`. |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics 4 measurement ID. |
| `NEXT_PUBLIC_GTM_ID` | Optional Google Tag Manager container ID. |

If `RESEND_API_KEY` or `CONTACT_FROM_EMAIL` is missing, the contact API fails closed with `503` and a `not_configured` code, and the form shows a direct email fallback (`contact.civena@gmail.com`). No messages are lost or silently faked.

## SEO & security

- Per-page metadata with canonical URLs, Open Graph and Twitter cards (`lib/seo.ts`).
- Dynamic OG images: `app/opengraph-image.tsx` (default) and `app/insights/[slug]/opengraph-image.tsx` (articles).
- JSON-LD: Organization, WebSite, BreadcrumbList, Article, FAQPage, Person.
- `sitemap.xml` and `robots.txt` generated from content.
- Security headers in `next.config.mjs`: `X-Content-Type-Options`, `Referrer-Policy`, HSTS, `X-Frame-Options`, `Permissions-Policy`, and a report-only CSP starter.
- `civena.ir` (apex) permanently redirects to `https://www.civena.ir`.

## Design system

Tokens live in `app/globals.css` (`@theme inline` + CSS variables):

- **Navy** `#071827` (primary / dark sections), **Petroleum** `#103D52` (secondary panel), **Champagne Gold** `#C6A46A` (accent), **Warm White** `#F7F8F8` (background), **Ink** `#182631` (body text). `#80643A` (`gold-ink`) is used for small gold text on light backgrounds to preserve contrast.
- Fonts: **Manrope** for display/headings and **Inter** for body text (loaded via `next/font`).
- Components use semantic tokens (`bg-background`, `text-foreground`, `text-gold`, …) rather than raw palette classes.

## Content & compliance notes

- Market profiles and articles are educational reference material compiled from public sources (EIA, IEA, OPEC, JODI, companies). They intentionally avoid hard-coded current prices, production volumes or reserve figures; readers are directed to primary sources for live data.
- Pages clearly state that CIVENA ENERGY is an early-stage brand and that nothing on the site is an offer, trading advice or a claim of operating assets. Review these statements with the brand owner before launch.
- The map uses Esri World Imagery satellite tiles (attribution shown in-app and dimmed with CSS to match the dark section). Cartography is for orientation only.
