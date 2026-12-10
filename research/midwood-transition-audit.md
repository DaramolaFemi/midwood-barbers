# Midwood transition audit

Verified source: local `main` and GitHub `main` of `DaramolaFemi/Queenstreet-barbershop` both pointed to `2b6d94ca656f0e96b0762d433faf142e1495b641` on 2026-12-10. This copy uses tracked source files only. The source's untracked `research/originals/` and `research/screenshots/` are excluded.

## Keep as engineering foundation

Next.js App Router architecture; route, navigation and page transition patterns; responsive components; motion controller and scroll restoration; barber roster and profile routes; gallery and journal components; image restoration workflow; accessibility and performance work. Existing `qs` CSS classes, data attributes and scroll storage keys are internal implementation identifiers; rename carefully during component work, after checking selectors and stored state.

## Replace or redesign before launch

| Area | Current implementation | Required Midwood work |
| --- | --- | --- |
| Logos and brand graphics | `public/images/queen-street/brand/`, hero layers, footer art, chair and sculpture images; header and footer in `components/SharedHeader.tsx`, `components/HomeMobileMenu.tsx`, `components/IllustratedFooter.tsx`, `app/globals.css` | Replace with verified Midwood logo and visual system. Do not reuse Queen Street marks or branded illustrations. |
| Photographs | `public/images/queen-street/{barbers,gallery,services,edited}/`, images referenced throughout pages and components; restoration mapping in `scripts/restore-photographs.cjs` | Source and approve Midwood photos, then update references, captions, alt text, provenance and generated variants. |
| Video and 3D | No tracked video, `.glb` or `.gltf` assets or 3D runtime dependency found. Kinetic hero and layered chair visuals are image/CSS based. | Reassess motion and dimensional imagery during design; do not assume a 3D model exists. |
| Typography and colour | Barlow Condensed, DM Sans, Georgia; red, cream and coastal blue tokens and hard-coded values in `app/globals.css` and CSS modules | Define a Midwood palette and type system from authentic brand references before editing styles. |
| Business identity and copy | Queen Street story, Wilmington and Surf City history, services, FAQs, reviews and captions in `app/`, `components/`, `lib/service-editorial.ts`, `lib/location-experience.ts` | Replace with verified Midwood language, services, policies and customer proof. Existing Queen Street copy is placeholder only. |
| Locations and contact | Two Queen Street locations, addresses, phone numbers, emails, hours and Instagram accounts in `lib/data.ts`; maps in `app/contact/page.tsx`; location routes | Confirm Midwood location count, address, hours, phone, email, socials and map links. Remove obsolete Queen Street location paths when section design is approved. |
| Barbers and booking | Queen Street people, portraits and external Square/Booked Solid booking URLs in `lib/data.ts`, `lib/location-experience.ts`, `components/BarberRoster.tsx` and service pages | Confirm Midwood roster, roles, profiles, services, prices, booking provider and links. Do not route Midwood visitors to Queen Street bookings. |
| SEO and metadata | Root title/description/Open Graph changed to neutral Midwood preparation text; page-level metadata still names Queen Street. `app/robots.ts` disallows all and `app/sitemap.ts` is empty. | Replace per-page SEO only after content is verified. Keep indexing disabled until launch approval. |
| Research and provenance | `research/` contains Queen Street source links, brand research and asset notes | Retain temporarily for provenance, then archive or remove when Queen Street assets are fully replaced. |
| Project identity | Package and lockfile renamed to `midwood-barbers`; README and root metadata updated | Keep repository and any future hosting association independent. No Vercel project association is included. |

## Design direction

Editorial luxury, neo-brutalism and American heritage are starting references, not a finalized visual specification. Establish the actual Midwood brand identity with source materials before redesigning the first section.

## Launch gate

This scaffold is intentionally unsuitable for public launch while it contains Queen Street business information and outbound links. Validate Midwood facts, asset rights, accessibility, responsive behavior and SEO before deployment.
