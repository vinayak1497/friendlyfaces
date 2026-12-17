# Friendly Faces — Motion System

Motion principle: **warm, deliberate, never dizzy.** Every movement should feel like a hand extended — a reach, a settle, a smile. Motion is built with GSAP 3 + ScrollTrigger + `@gsap/react` (`useGSAP`/`useGSAP` scoped contexts) and Lenis as the single smooth-scroll engine. There is no second scroll hijacker, no Framer Motion, no CSS scroll-smooth when Lenis is active.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(.5, 0, 0, 1)` | MindMarket-derived signature ease for reveals, wipes, curtains |
| `--ease-spring` | `cubic-bezier(.34, 1.56, .64, 1)` | Small UI pops, magnetic buttons |
| `--dur-fast` | `.2s` | Hover, focus, button press |
| `--dur-mid` | `.6s` | Micro reveals, list rows |
| `--dur-slow` | `.8s` | Image masks, panels |
| `--dur-xslow` | `1s` | Page curtain, section transitions |

GSAP defaults: `ease: "power3.out"`, `duration: 0.9`, transform/opacity only. `ScrollTrigger.config({ ignoreMobileResize: true })`. `gsap.matchMedia()` drives desktop vs mobile branches. Every timeline lives inside `useGSAP` with automatic cleanup and `ScrollTrigger.refresh()` after fonts/images settle.

## Reduced Motion & Performance Rules

- `prefers-reduced-motion: reduce`: Lenis is never initialised; the logo intro is skipped entirely (and marked seen); pinned/horizontal timelines are replaced by static or native-scroll layouts via `gsap.matchMedia`; parallax, marquees and auto-rotations stop; content is visible immediately with no opacity:0 starting state. CSS adds a global reduced-motion guard for transitions/animations.
- Only `transform`, `opacity`, `clip-path` and `filter` are animated. Never animate `top/left/width/height`; `will-change` is applied only to active layers and removed on complete.
- No scroll listeners doing layout reads. Counters use `gsap.to` on an object + `innerText` update inside `requestAnimationFrame`.
- Images below the fold use `next/image` with sizes; the hero LCP is live text, not an image. Decorative SVG logo uses `aria-hidden` and no JS.
- `ScrollTrigger.refresh()` is called after route transitions and on image load for the hero ledge.

## Signature Logo Intro (5.8s, homepage, once per session)

Implementation: `src/components/motion/LogoIntro.tsx`. An overlay is server-rendered hidden (`display:none`); a tiny client effect arms it only on `/` when `sessionStorage.ff-intro-seen` is absent, motion is allowed, and `?intro=0` is not set. `?intro=1` forces a replay for QA. The page renders underneath from byte one — the intro never blocks first paint, and with JS disabled it never appears.

| Time | Beat | Technique |
| --- | --- | --- |
| 0.00–0.55s | **Dot** — orange dot pops at centre | scale 0 → 1 with back.out; charcoal field fades in |
| 0.55–1.25s | **Circular form** — dot swells into a 176px orange disc | scale/width circle, inner highlight ring |
| 1.15–1.85s | **Two F elements** — two orange “F” forms emerge and split left/right | the two F glyphs slide ±58px and tilt ±8°; the disc splits into halves |
| 1.70–2.35s | **Circular head** — lime disc drops above the Fs, green dot settles | y −90 → 0, scale 0.4 → 1 |
| 2.20–3.10s | **Green field** — brand green circle expands to fill viewport | `clip-path: circle(0% → 150%)` |
| 2.70–3.75s | **Exact logo** — original SVG groups assemble; wordmark letters reveal in order | each wordmark path rises/fades with stagger; icon groups scale from 0.92 with mask |
| 3.75–4.80s | **Hold** — logo breathing gently; tagline fades in under it | 1s hold with tiny scale drift |
| 4.80–5.65s | **Seamless handoff** — green curtain lifts with rounded bottom corners revealing the hero beneath, logo glides toward the nav position | `clip-path: inset(0 0 0 0 round 0 0 40px 40px)` → `inset(0 0 100% 0 round 0 0 40px 40px)`; hero elements are already in place |
| 5.65s | Complete — overlay unmounted, `sessionStorage.ff-intro-seen = 1` | body scroll restored |

Controls & resilience:
- **Skip intro** button (top right, ≥44px) and `Escape`/`Enter` on the overlay end the timeline immediately, call `tl.progress(1)`/kill, and reveal the page.
- Focus moves to the skip button while playing; `inert`/`aria-hidden` applied to the page wrapper is avoided — instead `aria-modal="false"`, overlay `role="dialog"` with label “Friendly Faces logo animation”, and skip is first focusable.
- If GSAP fails to load, the overlay is never armed (dynamic import inside effect with try/catch), so the hero is visible.
- Body scroll is locked only during the ≤5.8s playback via `overflow:hidden` on `<html>` and released on complete/skip/unmount.

## Per-Section Choreography (distinct identities)

| Section | Motion identity |
| --- | --- |
| Floating nav | Slides down on load; compresses/shows hairline + soft shadow after 80px; hides on scroll down, returns on scroll up; dropdowns wipe open with stagger; mobile menu is a full-height green panel with clip-path circle reveal, staggered links, focus trap, Esc to close. |
| Hero | Staggered line-mask reveal for H1 lines after intro (or on load); gentle scroll-scrub: heading drifts up 14%, photo ledge parallax at different speeds, rotating logo stamp (CSS linear rotation, paused for reduced motion); marquee ribbon. |
| Manifesto | Words fade from 20% → 100% opacity as the paragraph scrolls through a pinned-ish range (ScrollTrigger scrub); highlighted words flip to orange/deep green; small seal rotates. |
| Our Story | Sticky left column; right narrative blocks reveal with clip-path; milestone years pin-step; photos parallax inside overflow-hidden frames with a slight scale settle. |
| Why Friendly Faces? | Horizontal ticker moves with scroll velocity; three numbered reasons slide in from alternating sides with line draw; photo clip-path reveal from bottom. |
| Mission & Vision | Charcoal panel pinned for 1.2 viewports: first Mission rises word-by-word, then Vision pushes it up; lime/orange arcs rotate slowly in background. |
| Core Values | Rows expand on hover/focus/tap via height auto + opacity; a coloured fill bar wipes across; giant index number drifts horizontally slightly with scroll. |
| What We Stand For | Sticky keyword column swaps words as six commitments pass; each row has a thin rule that draws in; ticker marquee with CSS animation. |
| Impact in Numbers | Left intro is sticky; right cards enter alternating x offsets with rotation ≤1.5°; numbers count up once when 60% visible; background per card. |
| Explore Our Work | Desktop: section pinned, horizontal track translates by `-(scrollWidth - viewport)`; card images have inner parallax; progress bar scales. Mobile/tablet/reduced motion: native horizontal scroll-snap with no pin. |
| Footprints | On scroll, SVG coast path draws (`stroke-dashoffset`), dots pop with stagger; selecting a place animates dot pulse and swaps the detail card; on mobile, list buttons below map. |
| Recognition | Horizontal offset editorial columns; each artefact lifts slightly and image reveals with clip-path; hover previews “View evidence”. |
| Everyone Has Something to Give | Six rows; hover/focus floods row with orange/green/lime and nudges arrow; rows stagger in. |
| Join the Movement | Oversized words slide horizontally on scroll; magnetic CTA buttons; green field clip-wipes in. |
| Footer | Giant “Let's be friends.” reveals per line; CTA panel lifts; back-to-top smooth-scrolls with Lenis. |
| Page transitions | `PageTransition` overlay: on internal link click a charcoal/green panel wipes up from bottom with logo dot, route changes, panel wipes away (total ≈0.9s); skipped for reduced motion and modifier clicks. Next.js `<Link>` remains the source of navigation. |
| Events archive | Cards enter in a staggered batch; filtering uses FLIP-style scale/opacity transitions (`gsap.fromTo` on layout change) while URL params update with `router.replace`; result count announced via `aria-live`. |
| Event detail | Cover image clip reveal + slight scale; title lines stagger; stats count; gallery items batch-reveal; lightbox fades/zooms with focus trap. |
| Team page | Names rise line by line on scroll; hovered row slides right and index turns orange. |
| Achievements | Evidence cards reveal with clip-path; viewer zooms from thumbnail; timeline dot draws. |
| Custom cursor / magnetic buttons | Optional desktop-only custom cursor dot that scales over links (hidden on touch/reduced motion); magnetic pull ≤10px on primary buttons. |

## Smooth Scroll

`SmoothScroll.tsx` dynamically imports Lenis inside an effect when motion is allowed. `lenis.on("scroll", ScrollTrigger.update)`; `gsap.ticker.add(time => lenis.raf(time * 1000))`; `gsap.ticker.lagSmoothing(0)`. Lenis instance is exposed through a module-level getter (`getLenis()`) so nav dropdown scroll, back-to-top and hash links use `lenis.scrollTo`. On route change, `ScrollTrigger.getAll().forEach(t => t.kill())` runs in component cleanups; `ScrollToTop` resets scroll to 0 instantly after navigation. Lenis is destroyed on unmount/reduced-motion change.

## QA Checklist

- [ ] Intro plays ≤5.8s, skips via button and Escape, appears once per session, skipped with reduced motion, page visible if JS fails.
- [ ] No console errors/hydration warnings on any route.
- [ ] No horizontal overflow at 1920/1440/1280/768/390/360.
- [ ] Keyboard-only: skip link, nav, dropdowns, mobile menu, filters, lightbox, viewers.
- [ ] Reduced-motion: all content visible, no pinned traps, Lenis off, intro off.
- [ ] ScrollTrigger refreshed after route change and on resize; no stale pins.
- [ ] Lighthouse mobile: performance ≥90 (practical), accessibility/SEO ≥95.
