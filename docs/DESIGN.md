# Friendly Faces — Design Direction

## Concept Card

- **Client:** Friendly Faces, a youth-led social organization in Vartak Nagar, Thane West, Maharashtra, India.
- **Brand line:** “Every face deserves a reason to smile.”
- **Concept name:** *Reasons to Smile* — an editorial field journal of small, repeated acts that add up.
- **Idea in one sentence:** Take MindMarket's confident editorial scale, floating navigation and full-bleed colour panels, then replace its playful tech mood with the warmth of a people-powered local movement: bright logo green, real faces, oversized tight type and one italic serif word that lands like a smile.
- **Feeling:** Optimistic, grounded, youthful, organised, unmistakably Indian and unmistakably Thane. Never charity-poster pity; never corporate CSR gloss.
- **Audience:** Young volunteers and first-time donors, Thane residents and well-wishers, partner organisations, schools and cultural groups, journalists checking our record.
- **Primary action:** Join the Movement → `/get-involved`.
- **Secondary actions:** Explore events, see recognition, read our story.
- **Signature moves:** (1) the 5.8s SVG logo intro, (2) the green hero with a “peeking faces” photo ledge, (3) the pinned horizontal work rail, (4) the interactive Konkan footprints map, (5) the lime “Let's be friends.” footer with a white CTA panel.
- **What we will not do:** stock or AI imagery, invented stats/roles/testimonials, badges and pill soup, glowing gradients, glassmorphism, emoji UI, three identical feature cards, generic “NGO” blue-and-orange branding.

## Reference Study — MindMarket

Audited live at 1440×1000 and 390×844 (screenshots and compiled CSS saved under `docs/reference/` and `docs/research/`).

| Aspect | MindMarket | Our adaptation |
| --- | --- | --- |
| Palette | Flat green, beige, charcoal, yellow, coral, blue, pink | Logo-exact green `#5ED72D`, orange `#F6642D`, lime `#E0FE33`, warm off-white `#F8FAF5`, charcoal `#1F221D`, deep green `#267A32`, white. No extra hues. |
| Type | Inter 400/500 only; H1 ≈180px at 1440, weight 500, line-height .95, tracking −.06em; body 17px | Inter for everything structural, same tight display proportions (`clamp`), plus Instrument Serif italic as a single accent word in major headings. |
| Nav | Floating white rounded bar (68px, radius 10px, ~17px top inset), separate CTA pill, green circular menu button on mobile | Same floating geometry; charcoal “Join the Movement” pill; menu panel opens from the green round button. |
| Hero | Full viewport flat green, giant centred heading, bottom-anchored illustration | Full viewport flat green, three-line giant heading with serif italic “smile.”, real photo ledge at the bottom, original logo as a rotating stamp. |
| Section joints | Cream panel with large rounded top corners overlaps hero | Off-white panel, 36–48px top radius, overlaps hero by 48px. |
| Storytelling | Long pinned scrollytelling path with cards | Our Story + Mission/Vision use pinned split layouts; events use a pinned horizontal rail. |
| Numbers | Sticky intro left, large stacked cards right | Sticky intro left, six oversized stat cards in alternating white/mint/orange sliding on scroll. |
| Footer | Huge yellow footer with white CTA panel, giant “Let's Connect”, columns, back-to-top | Huge lime footer with white CTA panel, giant “Let's be friends.”, charcoal contact/nav columns, original full-colour logo, back-to-top. |
| Easing / durations | `cubic-bezier(.5,0,0,1)`, .2s/.6s/.8s/1s, radii 10/15/20/35/50px | Same easing family and duration tokens; radii 12/18/28/40/999. |

What we deliberately break from MindMarket: its Rive mascot becomes real photography and the logo geometry; its blue/pink/coral palette becomes strictly logo-derived; its software-agency copy becomes verified community record.

## Colour System

| Token | Hex | Role |
| --- | --- | --- |
| `--ff-green` | `#5ED72D` | Brand field, hero, primary accents, focus rings on dark |
| `--ff-deep` | `#267A32` | Deep green for accessible text on light green tints, hover |
| `--ff-orange` | `#F6642D` | Warm accent, large stat cards, illustration highlight |
| `--ff-lime` | `#E0FE33` | High-energy moments: footer field, markers, highlight words on charcoal |
| `--ff-ink` | `#1F221D` | Charcoal type, dark storytelling panels, buttons |
| `--ff-offwhite` | `#F8FAF5` | Primary page surface |
| `--ff-paper` | `#F1F3EA` | Quiet alternating surface |
| `--ff-white` | `#FFFFFF` | Floating nav, cards, CTA panel |
| `--ff-muted` | `#5D6358` | Secondary text (AA on off-white) |
| `--ff-line` | `rgba(31,34,29,.14)` | Hairline dividers only |

Contrast rules: charcoal on green (≈9.3:1), charcoal on orange (≈5.7:1), charcoal on lime (≈14:1), off-white on charcoal (≈15:1). Never set body text in orange or green on white; use deep green for small green text. The original logo's yellow wordmark is only placed on charcoal surfaces (footer, intro end card, 404). In the white nav we use the exact icon shapes from the original SVG plus a charcoal typographic wordmark.

## Typography

- **Display / UI:** Inter (variable, next/font, self-hosted at build). Weights 400, 500, 600, 700.
- **Accent:** Instrument Serif italic 400 — one or two words per view, never body copy.
- **Display scale:** `--step-hero: clamp(3.4rem, 1.6rem + 8.2vw, 10.5rem)`; `--step-h2: clamp(2.5rem, 1.1rem + 5.2vw, 7rem)`; `--step-h3: clamp(1.75rem, 1.1rem + 2.2vw, 3.25rem)`; `--step-lead: clamp(1.15rem, .9rem + .8vw, 1.65rem)`; body 17–19px; label 12px uppercase tracking .14em; numerals use `font-variant-numeric: tabular-nums`.
- Headlines: weight 600, line-height .9–.96, letter-spacing −.055em; serif accents weight 400, letter-spacing −.02em, line-height .8.
- Reading text max-width 62ch. Buttons and nav 15–16px weight 500.

## Grid & Layout

- 12-column fluid grid, max content width 1560px, page gutters `clamp(20px, 4.2vw, 72px)`.
- Section rhythm: desktop 140–200px vertical padding, mobile 88–112px.
- Section opener: tiny index “03 — Our Story” left, oversized title below, optional one-line deck right. No pills.
- Asymmetry: 5/7 or 7/5 splits, offset image columns, numbers hanging in margins.
- Borders are hairlines; cards have little or no radius except photos (radius 18–28px) and large colour panels (radius 36–48px). No drop shadows except a soft lift on the floating nav and lightbox.
- Mobile: single column, type scales via clamp, pinned sections become native horizontal scroll-snap or simple stacks; touch targets ≥44px.

## Imagery & Logo

- Every photograph is an authentic Friendly Faces asset, optimised to WebP under `public/assets/events/<slug>/01.webp…`; index 01 is the cover.
- Photos are presented in editorial frames: 4:5, 3:2 or square; some overlap and rotate ≤2° to feel like a scrapbook, never with fake Polaroid captions.
- Original logo: `/assets/logo/friendly-faces-logo.svg` is copied byte-for-byte. The icon groups (green, orange, lime) drive the nav mark, intro, favicon and decorative ripples.
- Graphic language: concentric arcs/ripples (a smile radiating), oversized section numerals, thin hand-drawn connector line on the map, repeating ticker text. No blobs, no glow, no gradient meshes.

## Page Blueprints

### Home (`/`)
1. **Hero** — green field; eyebrow “Thane-born. Youth-led. Since 2021.”; H1 “Every face deserves a reason to *smile.*”; lead; two CTAs; rotating logo stamp; photo ledge of four real faces; scroll cue.
2. **Manifesto** — off-white rounded panel; giant statement with green/orange highlights; signature line.
3. **Our Story** — sticky label/photo left, scrolling narrative right; milestone strip 2021→2026.
4. **Why Friendly Faces?** — orange-tinted/ink bento: three editorial reasons with large numerals and one photo, marquee phrase between.
5. **Mission & Vision** — charcoal pinned panel; two statements revealed as huge type with lime/orange accent shapes.
6. **Core Values** — four interactive numbered rows on paper; hover/tap expands description and floods a colour bar.
7. **What We Stand For** — off-white ticker band + six commitments in a 2-col editorial list with oversized keywords.
8. **Impact in Numbers** — sticky intro + six scrolling stat cards (white / lime / orange).
9. **Explore Our Work** — pinned horizontal rail of six events with progress bar; “View all 15 events”.
10. **Our Footprints** — interactive stylised Konkan map: Thane, Chiplun, Khed, Raigad; selectable list shows work there.
11. **Recognition** — off-white gallery of four verified artefacts (letters, newspaper, certificate) with link to Achievements.
12. **Everyone Has Something to Give** — six ways (time, skill, resources, voice, ideas, network) as a colour-flooding list.
13. **Join the Movement** — green CTA band, “Come as you are. Give what you can.”, buttons + contact details.
14. **Footer** — lime field, white CTA panel, giant “Let's be friends.”, full original logo, nav, contact, socials, back-to-top.

### About (`/about`)
Editorial opener; `#our-story` long-form story; `#mission-vision`; `#core-values`; `#areas-of-focus` (six focus areas linked to events); `#footprints` compact map/places; team link panel.

### Team (`/about/team`)
Typography-led roll call of the 11 members in the exact supplied order. No roles, bios, portraits or hierarchy. Hover/scroll reveal uses big names and index numbers.

### Events (`/events`)
Editorial archive hero; search input; category and year filters; count; animated list/grid of all 15 events (reverse chronological); URL params `q`, `category`, `year`; empty state with reset; shared event card.

### Event detail (`/events/[slug]`)
Breadcrumb/back; category, date, title, verified location, cover image, supplied description verbatim, verified stats callouts (only where supplied), gallery with accessible fullscreen lightbox (keyboard, focus trap, counter, captions), share (copy link + WhatsApp), prev/next, related events.

### Achievements (`/achievements`)
Honest framing: recognition is a by-product of showing up. Verified artefacts only: Wamanrao Oka Raktapedhi thank-you letter (18 Jul 2021), Thane Vaibhav coverage (13 Jul 2022), Sainath Seva Samiti 35th anniversary felicitation (21 Dec 2023), Wamanrao Certificate of Appreciation (21 Jun 2026, 40 donors). Lower-key “Moments of gratitude” strip for two community felicitation photos. Fullscreen viewer for all artefacts.

### Get Involved (`/get-involved`)
Five paths: volunteer, collaborate, suggest an initiative, contribute skills/resources, spread awareness. Every action resolves to real email/phone/Instagram/Facebook links (mailto with prefilled subject/body). No fake form, no payment or donation collection.

### Contact (`/contact`)
Exact contact details, short note, direct action cards (call, email, Instagram, Facebook, visit), simple “what to include in your message” list. No fake form.

### Privacy (`/privacy`) and 404
Plain-language privacy note describing this static site's lack of tracking/forms; custom 404 with oversized type, logo and routes home.

## Genericness Test

- Swap the logo and colours: does it still look like Friendly Faces? The hero photo ledge, serif-italic smile, ripple geometry and lime footer carry identity beyond colour.
- Does any section use three identical icon cards? No; values are a list, stats are stacked cards, give/get is a colour-flood list, focus areas are an editorial index.
- Any fake metrics/testimonials/roles? No. Every number traces to event descriptions or recognition letters and is labelled as approximate where the source says so.
- Is the motion decorative only? No; pinned work rail, map selection, values expansion and counters all communicate structure.
- Is the typography doing the heavy lifting? Yes: oversized tight Inter, clear section indices, generous whitespace, one serif accent.

## Accessibility & Performance Targets

- WCAG 2.2 AA: skip link, landmarks, visible focus rings, keyboard-operable menus/filters/lightbox, aria-live updates, reduced-motion fallbacks, 44px touch targets.
- LCP < 2.5s, CLS < 0.1, INP < 200ms; Lighthouse Accessibility/SEO ≥ 95, Performance ≥ 90 on production build.
- All motion uses transform/opacity/filter clip; ScrollTrigger refreshed on route change; Lenis is the only smooth-scroll engine and is disabled under reduced motion.
