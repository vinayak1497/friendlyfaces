# Friendly Faces — Content Model & Copy Record

All public copy is either (a) supplied organisation facts, (b) the 15 event descriptions supplied in `Assets/Images/Events/Friendly_Faces_Event_Descriptions.txt` (used verbatim on event pages), or (c) clearly editorial connective copy written for this site that makes no new factual claims. No invented roles, bios, testimonials, endorsements, partner logos, financial details or numeric outcomes.

## Organisation Facts (single source: `src/data/org.ts`)

| Field | Value |
| --- | --- |
| Name | Friendly Faces |
| Tagline | Every face deserves a reason to smile. |
| Address | Vartak Nagar, Thane West, Maharashtra, India — 400606 |
| Phone (display / href) | `84529 84743` / `tel:+918452984743` |
| Email | `friendlyfaces1405@gmail.com` (`mailto:friendlyfaces1405@gmail.com`) |
| Instagram | `https://www.instagram.com/friendlyfaces_org/` |
| Facebook | `https://www.facebook.com/profile.php?id=61587916036055` |
| Origin | Began in Thane in 2021; youth-led; active across Thane, Chiplun, Khed and Raigad. |
| Assumed canonical | `https://friendlyfaces.org` via `NEXT_PUBLIC_SITE_URL` (placeholder — confirm before launch). |

No LinkedIn, no additional numbers, no registration/80G/FCRA claims, no financial donation channels.

## Voice

Plain, warm, specific, collective (“we”, “our volunteers”, “together”). Short sentences next to big type. No saviour language, no pity, no superlatives, no inflated claims. Where a number comes from a wider campaign or a letter, attribute it in the same breath (“reportedly”, “according to the certificate”, “approximately”).

## Navigation (exact)

- Logo → `/`
- Home → `/`
- About Us ▾ → Our Story (`/about#our-story`), Mission & Vision (`/about#mission-vision`), Core Values (`/about#core-values`), Our Team (`/about/team`)
- Our Work ▾ → Explore Events (`/events`), Areas of Focus (`/about#areas-of-focus`)
- Achievements → `/achievements`
- Get Involved → `/get-involved`
- Contact → `/contact`
- CTA: Join the Movement → `/get-involved`

## Routes

`/`, `/about`, `/about/team`, `/events`, `/events/[slug]` (15 static slugs), `/achievements`, `/get-involved`, `/contact`, `/privacy`, `not-found` (404).

## Homepage Section Copy Spine

1. **Hero** — eyebrow “Thane-born. Youth-led. Since 2021.”; H1 “Every face deserves a reason to *smile.*”; lead “We are Friendly Faces — a youth-led social organization turning everyday kindness into lasting change across Thane and beyond.” CTAs: Join the Movement / Explore our work.
2. **Manifesto** — “Change doesn't always arrive with a grand plan. Sometimes it starts with a storm-hit garden, a spare Saturday, a neighbour who knows a neighbour. We are a group of young people in Thane who believe that showing up — again and again — is the most powerful thing a community can do. Every camp, every classroom, every fort replica and every relief kit is one more reason to smile.”
3. **Our Story** — Began in May 2021 when volunteers restored a storm-damaged garden in Thane. The first blood donation camp followed in July 2021, then flood relief for Chiplun and Khed, festival outreach, cleanliness drives, eye care, traditional theatre and heritage celebrations. 2021–2026 milestones trace the journey; full narrative on `/about#our-story`.
4. **Why Friendly Faces?** — three reasons: “We start where we live” (local needs, local hands), “We keep coming back” (recurring camps and annual programmes), “We make room for culture” (health, environment, heritage and folk arts belong to the same idea of care).
5. **Mission** — “To bring people together around the needs that matter most — health, environment, culture and dignity — and turn everyday kindness into consistent community action.” **Vision** — “A society where every face, whatever its circumstances, has a reason to smile — and a part to play in someone else's.”
6. **Core Values** — 01 Dignity First; 02 Collective Action; 03 Consistency; 04 Cultural Rootedness.
7. **What We Stand For** — six commitments: Young people at the centre; Local first; No spectacle, just service; Every rupee and resource accounted for with care; Culture is care; Keep showing up.
8. **Impact in Numbers** (each traceable to event records, 2021–2026): 15 community initiatives; ~137 donations across first three blood camps; ~50 relief kits for Chiplun & Khed; 50+ people attended the eye check-up camp; 11 fort replicas built at Raigad; 4 regions in our footprints.
9. **Explore Our Work** — six featured events: Dashavatar 2026, Raigad Killa Mahotsva, Save SGNP, Shiv Janmotsav, Dashavatar 2025, Isha Eye Checkup (link to all 15).
10. **Our Footprints** — Thane (base; camps, drives, culture, advocacy), Chiplun (flood relief kits), Khed (relief distribution), Raigad (fort replicas with Gadkilla Pratishthan).
11. **Recognition** — four verified items; link to `/achievements`.
12. **Everyone Has Something to Give** — six ways: Time; Skills; Resources; Voice; Ideas; Network.
13. **Join the Movement** — “Come as you are. Give what you can.” Buttons to Get Involved, WhatsApp/call, email. Exact contact details repeated.
14. **Footer** — lime field; white CTA panel “Have a reason to smile? Pass it on.” / “Let's be friends.”; full original logo; nav columns; address/phone/email/socials; privacy link; “© 2026 Friendly Faces. Made with care in Thane.” Back-to-top.

## Data Architecture

| File | Contents |
| --- | --- |
| `src/data/org.ts` | Organisation facts, contact, socials, nav structure, canonical URL helper, focus areas. |
| `src/data/events.ts` | `Event` type, 15 events sorted reverse-chronologically with slug, name, date ISO, display date, year, category, location (only verified; empty when not stated), summary, verbatim description, stats, cover, gallery, featured flag. Helpers: `getEvent`, `getRelatedEvents`, `getAdjacentEvents`, categories, years. |
| `src/data/achievements.ts` | Verified recognition artefacts + gallery moments + lightbox captions. |
| `src/data/content.ts` | Homepage copy blocks: manifesto, story chapters, reasons, values, commitments, stats, footprints, ways to give, team names. |
| `src/data/team.ts` | Exact 11 names in order; no roles/bios. |

All pages consume these modules; no duplicated contact details or event copy.

## Event Data Summary (reverse chronological)

| # | Slug | Name | Date | Category | Verified location | Verified figures |
| --- | --- | --- | --- | --- | --- | --- |
| 15 | `dashavatar-2026` | Dashavatar 2026 | 2026-11-28 | Culture | — | Production “Dudhachi Saai, Swami Majhe Aaai” |
| 14 | `raigad-killa-mahotsva` | Raigad Killa Mahotsva | 2026-11-27 | Heritage | Raigad, Maharashtra | 11 fort replicas, 2 days, with Gadkilla Pratishthan |
| 13 | `save-sgnp` | Save SGNP | 2026-07-05 | Environment | Chitalsar-Manpada, Thane | Wider campaign: 1,000+ citizens reportedly, 193 acres |
| 12 | `shiv-janmotsav` | Shiv Janmotsav | 2026-02-19 | Culture | — | Drawing, essay, fancy dress; Powada by Krushnai Suhas Fondke |
| 11 | `dashavatar-2025` | Dashavatar 2025 | 2025-10-24 | Culture | — | First Dashavatar programme |
| 10 | `isha-eye-checkup` | Isha Eye Checkup | 2025-07-06 | Health | Sai Baba Mandir, Thane | 50+ attendees; with Isha Nethralaya |
| 9 | `3rd-blood-donation-camp` | 3rd Blood Donation Camp | 2023-07-23 | Health | — | ~45 donations; first 3 camps ~137 donations |
| 8 | `thane-station-cleanliness-drive` | Thane Station Cleanliness Drive | 2022-08-20 | Environment | Thane railway station | Invitation from Salute Veer; Swachh Bharat Abhiyan |
| 7 | `2nd-blood-donation-camp` | 2nd Blood Donation Camp | 2022-07-10 | Health | Sai Baba Mandir, Thane | ~42 donations; with Wamanrao Blood Bank |
| 6 | `old-age-home-visit` | Old Age Home Visit | 2021-11-14 | Community | Niti Foundation, Yeoor, Thane | Children's Day companionship visit |
| 5 | `corona-tribute` | Corona Tribute | 2021-11-04 | Community | — | Handmade kandil honouring frontline workers |
| 4 | `navratri-social-outreach` | Navratri Social Outreach | 2021-10-21 | Community | Bamangarh & Madangarh | Supplies for Katkari Adivasi families |
| 3 | `chiplun-flood-relief-camp` | Chiplun Flood Relief Camp | 2021-07-31 | Relief | Chiplun & Khed, Maharashtra | ~50 relief kits, 2-day distribution |
| 2 | `1st-blood-donation-camp` | 1st Blood Donation Camp | 2021-07-18 | Health | Sai Baba Mandir, Thane | ~50 donors; with Wamanrao Blood Bank |
| 1 | `tree-plantation-drive` | Tree Plantation Drive | 2021-05-23 | Environment | — | 4 tulsi, 3 coconut, 2 neem, 2 jasmine + more |

Categories used for filters: Health, Environment, Culture, Heritage, Community, Relief. “Location” is omitted from display when not stated in source material.

## Achievements Content (only verified)

1. **Thank-you letter — Kai Wamanrao Oka Raktapedhi** (18 July 2021). 50 registered donors; all donated. Signatory: Surendra Belwalkar, Personal Relations Officer. Personal mobile number and letterhead contact strip redacted before publishing.
2. **Newspaper coverage — Thane Vaibhav, Mai Edition** (13 July 2022, Page 8). Marathi report “रक्तदान शिबिर उत्स्फूर्त प्रतिसाद” on the blood donation camp. Source image low resolution; displayed as an artefact, not full-bleed.
3. **Felicitation — Shri Sainath Seva Samiti, Vartak Nagar** (21 December 2023). Letter and memento marking the Samiti's 35th Vardhapan Din Utsav, recognising Friendly Faces' support at blood donation camps, free medical camps, senior-citizen work and COVID-19 relief. Letterhead phone/email redacted.
4. **Certificate of Appreciation — Kai Wamanrao Oka Raktapedhi** (21 June 2026). For a blood donation camp organised by Friendly Faces & Sainath Seva Samiti at Vartak Nagar, Thane; 40 voluntary donors. This is recognition evidence, not listed as one of the 15 archive events.
5. **Moments of gratitude** — (a) Community felicitation, 2024: group photo with trophy and bouquet at a public programme whose banner identifies a 2024 Savarkar Jayanti occasion; we do not claim organisational endorsement. (b) An undated bouquet presentation before a Swami Samarth shrine, captioned only as a moment of gratitude. (c) Two further Sainath Seva Samiti felicitation photographs from 2023.

## Get Involved Paths

Volunteer · Collaborate · Suggest an initiative · Contribute skills or resources · Spread awareness. Each has a mailto link with a prefilled subject and body (or tel/social links). We explicitly state that the site does not accept money or process donations.

## Privacy Summary

No analytics, ads, trackers, accounts, forms or payment processing. Contact happens through the visitor's own phone/email/social apps. Session storage is used for one key (`ff-intro-seen`) to avoid replaying the logo intro. Hosting logs may be processed by the hosting provider. Contact details are published with consent for organisational communication.

## Open Verification Items

- Confirm final production domain and set `NEXT_PUBLIC_SITE_URL` before launch.
- Confirm consent for identifiable people (especially children, senior citizens and patients) in event photographs and achievement images.
- Confirm the “Our Story”, Mission/Vision and values wording with Friendly Faces leadership (editorial drafts written from verified records).
- Confirm whether “approx. 50 donors” for the 2026 recognition camp should later be added as a 16th event (not added now).
- Confirm accuracy of the 2024 community felicitation caption and whether Friendly Faces wishes to name the presenting organisation.
- Add real team portraits only if supplied; none exist in the asset pack.
