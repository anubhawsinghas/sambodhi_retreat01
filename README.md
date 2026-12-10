# Sambodhi Retreat — Website

The official multi-property web application for **Sambodhi Retreat**, presenting its flagship resort in **Bodhgaya, Bihar** and its estate in **Dhanbad, Jharkhand**. Built with Next.js App Router, TypeScript, CSS Modules, GSAP ScrollTrigger, and Lenis smooth scrolling.

---

## Tech Stack

- **Framework:** Next.js 15 (`^15.3.2`) App Router with React 19 (`^19.1.0`) and TypeScript (`^5.8.3`)
- **Styling:** CSS Modules + global design tokens (`src/styles/tokens.css`, `src/styles/globals.css`)
- **Typography:** `Cormorant Garamond` (display) & `Manrope` (body/UI) via `next/font/google`
- **Motion & Interaction:** GSAP (`^3.15.1`) + ScrollTrigger, Lenis (`^1.3.30`) smooth scroll, Motion (`^12.12.1`), custom cursor (`CustomCursor`)
- **Forms & Validation:** `react-hook-form`, `@hookform/resolvers`, `zod`
- **Cloudflare & Storage:** `@opennextjs/cloudflare`, `wrangler`, Cloudflare Workers & Cloudflare D1 (booking persistence)
- **Icons:** `lucide-react`
- **Testing & Quality:** Vitest + Testing Library (unit), Node test runner (contracts), Playwright + `@axe-core/playwright` (E2E & accessibility), ESLint, Prettier

---

## Project Structure

```text
sambodhi_retreat01/
├── cloudflare/
│   ├── migrations/
│   │   └── 0001_create_bookings.sql  Cloudflare D1 schema for booking requests
│   ├── src/
│   │   └── worker.ts                 Standalone Cloudflare Worker API for D1 bookings
│   └── wrangler.toml                 Standalone Worker + D1 Wrangler configuration
├── public/
│   └── images/
│       ├── bodhgaya/                 Bodhgaya hero, destination & gallery WebP assets
│       ├── dhanbad/                  Dhanbad estate, rooms, dining & gallery WebP assets
│       ├── legacy/                   Shared property photography, gallery & SVG watermarks
│       ├── menu-images/              Local dish photography for the on-site Live Menu
│       └── shared/                   Cross-site banners, story & footer horizon images
├── scripts/
│   └── convert-images-webp.mjs       WebP image conversion & reference validation script
├── src/
│   ├── app/
│   │   ├── layout.tsx                Root layout, fonts, global styles, header/footer & motion controller
│   │   ├── page.tsx                  Main landing page (/) — Hero, Story, Destinations, Contact
│   │   ├── about/                    About Sambodhi Retreat (/about)
│   │   ├── api/
│   │   │   └── bookings/route.ts     POST /api/bookings endpoint (Cloudflare D1 storage)
│   │   ├── blog/                     Editorial journal index (/blog) & article pages (/blog/[slug])
│   │   ├── book/                     Unified booking enquiry page (/book?property=bodhgaya|dhanbad)
│   │   ├── contact/                  Contact & property locations (/contact)
│   │   ├── privacy-policy/           Privacy Policy (/privacy-policy)
│   │   ├── terms/                    Terms & Conditions (/terms)
│   │   ├── cancellation-and-refunds/ Cancellation & Refund Policy (/cancellation-and-refunds)
│   │   ├── bodhgaya/                 Bodhgaya landing (/bodhgaya) + accommodations, banquet-halls,
│   │   │                             booking, dining, dining/menu, event-venue, gallery
│   │   ├── dhanbad/                  Dhanbad landing (/dhanbad) + accommodations, booking,
│   │   │                             dining, dining/menu, experiences, gallery
│   │   ├── robots.ts                 Generated robots.txt
│   │   └── sitemap.ts                Generated sitemap.xml
│   ├── components/
│   │   ├── accommodation/            Room cards & category filter components
│   │   ├── blog/                     Blog card component
│   │   ├── book/                     Interactive booking request client (BookNowClient)
│   │   ├── destination/              Property destination card
│   │   ├── hero/                     Reusable Hero component
│   │   ├── home/                     Main landing page sections (HomeNav, HomeHeroSlideshow,
│   │   │                             HomePetalOverlay, HomeReveal, HomeEnquiryForm, HomeFooter)
│   │   ├── layout/                   Global Header, Footer, FooterGate, PropertyNav &
│   │   │                             SiteMotionController (Lenis + GSAP ScrollTrigger sync)
│   │   ├── legacy-home/              Editorial sections & inner shells used by Bodhgaya, Dhanbad
│   │   │                             and shared editorial pages (AmenitiesSection, VillasSection,
│   │   │                             AccommodationsScrollSection, VenuesSection, DiningSection,
│   │   │                             GallerySection, FooterSection, EditorialPageShell,
│   │   │                             LiveMenuClient, CustomCursor, etc.)
│   │   ├── shared/                   BookingCta, BookingPrototype, EnquiryForm,
│   │   │                             GalleryWithLightbox, NewsletterForm
│   │   └── ui/                       Breadcrumbs, Button, PlaceholderNotice, SectionHeading
│   ├── data/
│   │   ├── brand.ts                  Shared brand metadata & contact details
│   │   ├── blog/posts.ts             Editorial blog articles
│   │   ├── dining/live-menu.ts       Structured on-site restaurant menu categories & dishes
│   │   └── properties/               Property configs (bodhgaya.ts, bodhgaya-rooms.ts,
│   │                                 dhanbad.ts, legacy-home.ts)
│   ├── lib/                          Booking resolver, Cloudflare D1 helper, constants, GSAP helpers,
│   │                                 legacy routes, redirects, SEO metadata builder, Zod validation
│   ├── styles/                       tokens.css & globals.css
│   └── types/                        Shared TypeScript interfaces (content.ts)
├── tests/
│   ├── setup.ts                      Vitest DOM setup
│   ├── contracts/                    ADR-012 contract tests (ipms247-booking.test.mjs)
│   ├── unit/                         Vitest unit & component tests (8 suites, 38 tests)
│   └── e2e/                          Playwright E2E & site-audit specs
├── next.config.ts                    Next.js configuration, OpenNext dev init & redirects
├── open-next.config.ts               OpenNext Cloudflare adapter configuration
├── playwright.config.ts              Playwright test runner configuration
├── tsconfig.json                     TypeScript compiler configuration
├── vitest.config.ts                  Vitest configuration
└── wrangler.jsonc                    Root Cloudflare Workers + Assets + D1 configuration
```

---

## Routes & Pages

| Scope | Routes |
| --- | --- |
| **Main Landing** | `/` |
| **Editorial & Info** | `/about`, `/blog`, `/blog/[slug]`, `/contact`, `/book` |
| **Legal** | `/privacy-policy`, `/terms`, `/cancellation-and-refunds` |
| **Bodhgaya** | `/bodhgaya`, `/bodhgaya/accommodations`, `/bodhgaya/accommodations/[slug]`, `/bodhgaya/banquet-halls`, `/bodhgaya/event-venue`, `/bodhgaya/dining`, `/bodhgaya/dining/menu`, `/bodhgaya/gallery`, `/bodhgaya/booking` |
| **Dhanbad** | `/dhanbad`, `/dhanbad/accommodations`, `/dhanbad/dining`, `/dhanbad/dining/menu`, `/dhanbad/experiences`, `/dhanbad/gallery`, `/dhanbad/booking` |

---

## How the Site Works

### 1. Visual System & Layout Shells
- **Palette & Typography:** Deep forest green (`#17291e`), warm cream (`#f2eee8`), ivory (`#faf9f5`), sage (`#cfd3bd`), and champagne gold (`#a98a4a` / `#c6a667`), paired with `Cormorant Garamond` display headings and `Manrope` body copy.
- **Navigation & Luminance-Aware Contrast:** Both the main landing page (`HomeNav`) and property landing pages (`LegacyPropertyHome`) use a transparent fixed header where the centered logo smoothly slides left on scroll via GSAP ScrollTrigger and automatically crossfades between light (`/images/logo.webp`) and dark (`/images/logo-landing.webp`) variants based on background luminance (`document.elementsFromPoint`). Inner editorial pages share `EditorialPageShell` with transparent scroll-aware contrast switching for the logo, `Book a Stay`, and call controls.
- **Smooth Scrolling & Custom Cursor:** `SiteMotionController` initializes **Lenis** smooth scrolling synchronized with GSAP `ScrollTrigger` (respecting `prefers-reduced-motion`). Desktop pointer devices get `CustomCursor` with click firework bursts, a `VIEW` badge on `#gallery` tiles (`data-cursor="view"`), and glassmorphic labels on curated showcase images (`data-cursor-label`).

### 2. Property Landing Architecture (`/bodhgaya` & `/dhanbad`)
- **Desktop:** Full-bleed hero with scroll-driven exit fade, Story section, pinned GSAP ScrollTrigger Amenities showcase (`01–05`), Signature Villas, pinned horizontal-scrolling Accommodations showcase, scroll-triggered Venues showcase, arch-framed Dining & interactive ledger, 11-tile sequential bento Photo Gallery with lightbox, and multi-column Footer.
- **Mobile (`< 768px`):** Amenities, Accommodations, and Dining switch to touch-friendly horizontal scroll-snap carousels with `"Swipe to explore →"` indicators and aligned card baselines; Gallery renders as a 2-column bento grid in strict `01 → 11` reading order.

### 3. On-Site Dining Menu & Booking Flow
- **Live Menu (`/bodhgaya/dining/menu`, `/dhanbad/dining/menu`):** Independent on-site menu powered by `LiveMenuClient` and `src/data/dining/live-menu.ts` with search, Veg / Non-Veg / Bestseller filters, collapsible category accordions, a floating `MENU` quick-jump modal, and local images in `public/images/menu-images/`.
- **Booking (`/book`):** Unified booking enquiry route accepting `?property=bodhgaya` or `?property=dhanbad` (`BookNowClient`), with property-specific room/venue selections, Zod validation, `POST /api/bookings` persistence to Cloudflare D1 (`SR-BG-XXXXXX` / `SR-DH-XXXXXX` reference codes), form reset on submit, and a full-screen confirmation overlay.

---

## Cloudflare Deployment & Booking Storage

Booking requests submitted on `/book` are validated by `src/app/api/bookings/route.ts` and persisted into Cloudflare D1 (`sambodhi-bookings`) using `src/lib/cloudflare-bookings.ts`:

1. **Native D1 Binding (Production on Cloudflare Workers):** `wrangler.jsonc` binds `DB` directly to the `sambodhi-bookings` D1 database.
2. **Standalone Worker / D1 REST API (Local Dev or External Hosting):** Configure either `CLOUDFLARE_BOOKING_WORKER_URL` (+ optional `CLOUDFLARE_BOOKING_SECRET`) or `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_D1_DATABASE_ID`, and `CLOUDFLARE_API_TOKEN` in `.env.local` (see `.env.example`).

### Deploy to Cloudflare Workers
Build and deploy from the project root:

```bash
npm run cf:deploy
```

For **Cloudflare Workers Git integration**, set:
- **Build command:** `npm run cf:build`
- **Deploy command:** `npx wrangler deploy`

To inspect stored bookings in D1 from `cloudflare/`:

```bash
npx wrangler d1 execute sambodhi-bookings --remote --command "SELECT reference_code, property, selection_name, guest_name, created_at FROM bookings ORDER BY created_at DESC LIMIT 10;"
```

---

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build optimized production bundle (`51` static/SSG + dynamic routes) |
| `npm run start` | Serve the production build |
| `npm run cf:build` | Build Next.js + OpenNext bundle for Cloudflare Workers (`.open-next/`) |
| `npm run cf:preview` | Build and preview locally in the Cloudflare Workers runtime (`wrangler dev`) |
| `npm run cf:deploy` | Build and deploy the site to Cloudflare Workers (`wrangler deploy`) |
| `npm run typecheck` | Run TypeScript compiler check (`tsc --noEmit`) |
| `npm run lint` | Run ESLint (`next lint`) |
| `npm test` | Run Vitest unit & component tests (`tests/unit/`) |
| `npm run test:contracts` | Run ADR-012 contract checks (`tests/contracts/`) |
| `npm run test:e2e` | Run Playwright E2E and accessibility tests (`tests/e2e/`) |
| `npm run format` | Format source and test files with Prettier |
| `npm run format:check` | Check formatting with Prettier |
| `npm run images:check` | Verify WebP asset references strictly |
| `npm run images:convert` | Convert source images to WebP and update references |

---

## Accessibility & Browser Support

- Tested across mobile (`360px`, `390px`), tablet (`768px`), and desktop (`1280px`–`1920px`) viewports.
- Full `prefers-reduced-motion: reduce` support: disables Lenis smooth scrolling, GSAP pin/scroll animations, and custom cursor effects while keeping all sections and carousels accessible in static/stacked layouts.

---

## License

All content, photography, and copy belong to Sambodhi Retreat. No license is granted for reuse outside this project.
