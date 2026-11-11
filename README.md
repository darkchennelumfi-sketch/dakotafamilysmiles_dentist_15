# Dakota Family Smiles

A complete marketing site for Dakota Family Smiles, a dental practice in Bismarck, North Dakota. The site is built with the Next.js App Router and uses only the facts, services, staff names, hours, address and reviews preserved from the practice's original website.

## Stack

- Next.js 15 (App Router, static generation)
- React 19 + TypeScript (strict)
- Tailwind CSS v4
- Zod for content and form validation
- React Hook Form + Radix Select for the appointment and message forms
- Motion for scroll reveals, carousels and dialogs
- Lucide icons
- Playwright + axe-core for end-to-end and accessibility checks

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To run the production build locally:

```bash
npm run build
npm start -- -p 3000
```

## Routes

The site has 50 internal routes:

- Core: `/`, `/contact`
- Meet Us: `/meet-us`, the dentist index and three dentist profiles, `/meet-us/meet-our-team`, `/office-tour`
- Services: `/services`, four category pages and 27 treatment pages under `/services/[category]/[treatment]`
- Patient resources: `/patient-resources`, financial options, patient forms, reviews, smile gallery, first visit and `/faq`
- Legal: `/privacy-policy`, `/cookie-policy`

All routes are statically generated. The sitemap and robots routes are generated from the same service and doctor data as the pages.

## Content and forms

Content lives in typed data modules under `src/lib`:

- `site.ts` — practice details, navigation, hours, reviews
- `services.ts` — service categories, treatments, steps and FAQs
- `doctors.ts` — dentist profiles
- `faqs.ts` — general FAQ groups
- `gallery.ts` — illustrated smile-gallery concepts

The appointment form stores an unfinished draft in `localStorage`, validates three steps with Zod, and posts to `/api/appointment`. The message form posts to the same endpoint. **The practice scheduling system is not connected in this build**: the endpoint validates and accepts the request, and the UI makes clear that a request is not a confirmed appointment.

The smile gallery is original illustration, not patient photography. No prices, insurers, guarantees or clinical outcomes are claimed.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

Playwright starts the production server on port `3210` by default and reuses an existing server when one is available. Set `PLAYWRIGHT_PORT` to use another port, or `PLAYWRIGHT_BASE_URL` to test an already-running deployment.

The E2E suite covers:

- All 50 routes, including status, `h1`, canonical URL and JSON-LD
- Sitemap completeness
- Breadcrumb and FAQ structured data
- Command palette, review carousel, FAQ accordion, service search and gallery lightbox
- The three-step appointment request and the patient message form
- Footer privacy link
- Mobile navigation and horizontal-overflow checks at 390px
- Axe scans for serious or critical WCAG 2.1 A/AA violations

## Project structure

```text
src/app/            route segments, metadata, API route, sitemap and robots
src/components/     layout, forms, gallery, carousel and UI primitives
src/lib/            typed content, validation and metadata helpers
tests/e2e/          Playwright smoke and interaction tests
```

All content is drawn from the original site snapshot kept alongside this project. Do not add facts, staff, credentials, prices, insurers or policies that were not present there.
