# Friendly Faces — Asset Audit

Audit date: 16 December 2026. Originals live untouched under `Assets/`. Full dimensions/sizes: `docs/research/asset-dimensions.json`. Contact sheets used during review: `docs/research/sheets/`. Derivatives manifest: `docs/research/optimized-manifest.json`.

## 1. Source Inventory

| Group | Files | Web derivatives | Notes |
| --- | --- | --- | --- |
| Logo (`Assets/Images/Logo/friendly-faces-logo.svg`) | 1 | `/public/assets/logo/friendly-faces-logo.svg` (byte-identical copy) | Original 500×500 SVG. Groups: green `#5ed72d`, orange `#f6642d`, lime `#e0fe33`, wordmark `#e6d95d`. Used whole in intro/footer/404; icon groups extracted for nav/favicon. |
| Events — 15 folders | 64 | 62 WebP under `/public/assets/events/<slug>/01…NN.webp` | Longest edge ≤1800px, quality 82. Cover is always `01.webp`. Uniform letterbox borders trimmed when detected. |
| Achievements — 5 folders | 10 | 9 WebP under `/public/assets/achievements/` | Two documents redacted (see §4); one redundancy omitted (see §3). |
| `Animation/` | 0 | — | Empty folder; no source videos or animation briefs supplied. |
| Lottie / Rive / stock / fonts media | 0 | — | Not supplied and not introduced. Fonts are self-hosted through `next/font`. |

Python/Pillow pipeline: `scripts/optimize_assets.py` (`npm run optimize:assets`). It never edits originals. AVIF/WebP resizing at request time is handled by `next/image`; local derivatives are WebP for direct use by the lightbox and static export.

## 2. Event Asset Register

Order reflects archive (reverse chronological). `Used` counts derivatives in `public/assets/events/`.

| Event | Source folder | Files | Used | Selected/omitted reasoning |
| --- | --- | --- | --- | --- |
| Dashavatar 2026 | `Dashavatar 2026` | 6 | 6 | Stage performance photographs; all landscape/portrait, cover = stage wide shot. |
| Raigad Killa Mahotsva | `Raigad Killa Mahotsva` | 3 | 3 | Fort replica display, dignitaries viewing replicas, group photo referenced in description. |
| Save SGNP | `Save sgnp` | 5 | 5 | Monsoon advocacy photos with placards; review for readable vehicle number plates before print use (none used as cover). |
| Shiv Janmotsav | `Shiv Janmotsav` | 5 | 5 | Children in fancy dress, drawing/certificate moments. |
| Dashavatar 2025 | `Dashavatar 2025` | 5 | 5 | Stage performances; cover wide shot. |
| Isha Eye Checkup | `Isha Eye Checkup` | 5 | 5 | 1 group photo (4032×3024 source) + 4 vertical screening photos showing senior patients. |
| 3rd Blood Donation Camp | `3rd Blood Donation Camp` | 5 | 5 | Donor/volunteer photos. One source file carries an older filename (`IMG-20220710…`) despite the 2023 date; description date 23 Jul 2023 is authoritative. |
| Thane Station Cleanliness Drive | `Thane station Cleanliness drive` | 1 | 1 | Single photo. Folder typo/casing preserved in repo; slug normalised to `thane-station-cleanliness-drive`. |
| 2nd Blood Donation Camp | `2nd Blood Donation Camp` | 4 | 4 | Square donor group photos, one wide cover. |
| Old Age Home Visit | `Old Age Home Visit` | 4 | 4 | 3 square photos + 1 tall collage (1012×1800). |
| Corona Tribute | `Corona Tribute` | 4 | 4 | Kandil-making and finished lanterns (“A BIG SALUTE!”, “CORONA WARRIORS”). |
| Navratri Social Outreach | `Navratri Social Outreach` | 3 | 3 | Distribution with Katkari Adivasi families. |
| Chiplun Flood Relief Camp | `Chiplun Flood Relief Camp` | 8 | 6 | Selected the 6 larger/unique images (1082×657, 1142×567, 1047×696, 1235×561, 1270×576, 590×330). Two 295×165 duplicates/low-res screenshots omitted. Screenshot sources are already compressed; treat as documentary-quality. |
| 1st Blood Donation Camp | `1st Blood Donation Camp` | 3 | 3 | Two cleaned PNGs + `donot.png`; all used. |
| Tree Plantation Drive | `Tree Plantation Drive` | 3 | 3 | Two vertical photos + square group photo. |

**Total events: 15. Originals: 64. Published derivatives: 62.**

All event titles, dates, categories and descriptions come from `Assets/Images/Events/Friendly_Faces_Event_Descriptions.txt`. Cover selection is purely curatorial; no image was generated, retouched beyond optimisation, or substituted with stock.

## 3. Achievement Evidence Register & Caption Decisions

| Output file | Source | Evidence read | Public caption / use |
| --- | --- | --- | --- |
| `wamanrao-thank-you-letter-2021.webp` | `Blood Donation/69c46e75-…webp` | Letter from Kai Wamanrao Oka Raktapedhi (R.S.S. Janakalyan Samiti), 18/07/2021; 50 registered aspirants all donated; signed Surendra Belwalkar, Personal Relations Officer | “Thank-you letter from Kai Wamanrao Oka Raktapedhi · 18 July 2021”. Personal mobile number redacted with a dark rounded bar. |
| `wamanrao-certificate-2026.webp` | `Blood Donation/WhatsApp Image 2026-12-16 at 11.49.38 AM.jpeg` | Certificate of Appreciation, Kai Wamanrao Oka Raktapedhi, Thane; Friendly Faces & Sainath Seva Samiti camp on 21/06/2026 at Vartak Nagar; 40 voluntary donors | “Certificate of Appreciation · 21 June 2026”. Treated as recognition, not a 16th archive event. |
| `thane-vaibhav-july-2022.webp` | `Newspaper/Thane Vaibhav.png` | Thane Vaibhav, Mai Edition, 13 July 2022, Page 8; headline “रक्तदान शिबिर उत्स्फूर्त प्रतिसाद” | “Thane Vaibhav · 13 July 2022”. Low-res 348×315 source; 2× Lanczos + gentle unsharp only. Displayed at modest size. |
| `sainath-letter-2023.webp` | `Sainath Seva Samithi/17874030932547274.webp` | Felicitation letter, Shri Sainath Seva Samiti, Vartak Nagar, Thane, 21/12/2023; 35th Vardhapan Din Utsav; cites support at blood donation camps, free medical camps, senior citizen work and COVID-19 relief | Cropped to upright letter half; letterhead phone/email strip masked; red-heart emoji overlays removed by crop. |
| `sainath-memento-2023.webp` | `Sainath Seva Samithi/18023032213893349.jpg` | Close-up of the Sainath Seva Samiti 35th anniversary memento held in front of a lit shrine | Cleanest artefact image for the recognition card. |
| `sainath-felicitation-2023.webp` | `Sainath Seva Samithi/17921970905816021.jpg` | Group with memento and garlanded elder on a decorated stage; same 21 Dec 2023 felicitation | Gallery/viewer evidence. |
| `sainath-group-2023.webp` | `Sainath Seva Samithi/18023096155449392.jpg` | Group receiving memento on red carpet; same event | Gallery/viewer evidence. |
| `community-felicitation-2024.webp` | `BJP/17910501626887745.jpg` | Group receiving trophy and bouquet in front of a banner that includes “2024” and a Savarkar Jayanti programme; folder name alone is not evidence of an official party endorsement | “Community felicitation · 2024”. No claim of official recognition or endorsement. |
| `community-felicitation-sandeep.webp` | `Sandeep/17927987154111250.webp` | Group with bouquet before a Swami Samarth shrine; no date or presenting body readable | “A moment of gratitude” (undated). Kept only in the low-key moments strip, never presented as a named award. |
| *Omitted* | `Blood Donation/WhatsApp Image 2026-12-16 at 1.14.24 PM.jpeg` | Group photo with certificate/banner at blood bank | Redundant with certificate artefact; omitted to keep the recognition set focused. Original retained. |

**Total achievement originals: 10. Published derivatives: 9.** No fabricated awards, numbers, quotes or endorsements.

## 4. Sensitive Data & Redactions

- Personal mobile number `98694 83564` on the 2021 Wamanrao thank-you letter — **redacted before publishing**.
- Sainath Seva Samiti letterhead phone/email strip and overlaid emoji hearts — **removed by crop/mask**.
- Certificate 2026 contains printed institutional letterhead and a signature only; no personal phone numbers observed. Signatures are part of the document's authenticity; if the signatory requests removal, mask before publishing.
- Newspaper scan contains the publication's printed page; no private individual data observed beyond names already published in the newspaper.
- Event photos may show identifiable adults, senior citizens, children and patients. Public display of children's images (Shiv Janmotsav, Dashavatar, Save SGNP, Isha) requires guardian/organisational consent. **Consent verification is an open item before launch.**
- Save SGNP photos include public placards and street context; avoid using any frame with identifiable vehicle numbers in paid or print promotion.
- No EXIF/location metadata is copied into derivatives (Pillow re-save drops EXIF).

## 5. Logo, Favicon & Social Cards

- `public/assets/logo/friendly-faces-logo.svg` — exact original file.
- `src/app/icon.png`, `src/app/apple-icon.png` — generated from the original SVG icon groups on a charcoal rounded tile (via `scripts/make_brand_assets.mjs`).
- `public/og/home.jpg`, `public/og/events.jpg`, `public/og/achievements.jpg` — 1200×630 social cards built from brand colours, original logo and authentic photography/typography (no stock). Route metadata references these files.

## 6. Missing Assets & Follow-ups

| Needed | Status | Mitigation shipped |
| --- | --- | --- |
| Team portraits | Not supplied | Typography-led `/about/team`; no placeholder avatars and no identity-mapped group crops. |
| Final domain | Not confirmed | `NEXT_PUBLIC_SITE_URL` fallback `https://friendlyfaces.org`, documented everywhere as placeholder. |
| High-res newspaper scan | Only 348×315 available | Displayed as small artefact with honest framing. |
| Chiplun low-res duplicates | Two 295×165 files | Omitted; six better derivatives used. |
| Team roles/bios/emails | Not supplied | Not invented; only the 11 names in the supplied order. |
| Partner logos | Not supplied / not licensed | Text names only where the event description already names collaborators. |
| Consistent event location fields | Only some descriptions state locations | Location omitted on cards/detail when not stated. |
