# Friendly Faces

The official website of **Friendly Faces**, a youth-led social organization based in Vartak Nagar, Thane West, Maharashtra — turning everyday kindness into lasting change since 2021.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4, with GSAP + Lenis for scroll motion.

## Pages

- `/` — Home: full-bleed hero slideshow, manifesto, story, areas of focus, stats, footprints map, recognition, ways to give
- `/about` — Our story, mission & vision, core values, areas of focus
- `/about/team` — The team behind Friendly Faces
- `/events` — Archive of 15 documented initiatives (2021–2026)
- `/events/[slug]` — Individual event pages (statically generated)
- `/achievements` — Recognitions and milestones
- `/get-involved` — Volunteer, partner and support
- `/contact` — Get in touch
- `/privacy` — Privacy policy

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run test:e2e` | Playwright tests |
| `npm run optimize:assets` | Re-optimize image assets (`scripts/optimize_assets.py`) |

### Environment

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin used for metadata, Open Graph URLs, JSON-LD, sitemap and robots. Defaults to `https://friendlyfaces.org` if unset. |

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` for your environment.

## Project structure

```
src/
  app/            App Router routes, global and per-page styles
  components/
    home/         Homepage sections (HeroSection, ValuesAccordion, WorkRail, FootprintsMap)
    layout/       SiteHeader, Footer
    motion/       SmoothScroll (Lenis), MotionController (GSAP ScrollTrigger), PageTransition, LogoIntro
    ui/           Logo and shared UI primitives
  data/           Organization details, navigation, events, achievements, content
  lib/            Lenis singleton and helpers
public/
  assets/         Logos, event and hero photography, achievement media
  og/             Open Graph images
docs/             Design, content and animation notes
```

## Deployment

Hosted on Vercel (Hobby). Every push to `main` triggers a production deployment.

```bash
vercel --prod
```

Set `NEXT_PUBLIC_SITE_URL` to the production origin in the Vercel project before deploying so canonical URLs and the sitemap use the live domain.
