# Spectrum Trading site audit (before the redesign)

Date: 2026-12-07 · Branch audited: `main` (commit `ba12999`)

## Stack and structure

- Next.js 16.4 App Router, React 19, TypeScript, CSS Modules (no Tailwind, no component library)
- Fonts: Barlow Semi Condensed (display) and Inter (body) through `next/font/google`
- One page, `/`: Header, Hero `#top`, Coverage `#coverage`, Film & Pricing `#film-pricing`, FAQs `#faqs`, Quote `#quote`, Footer `#site-footer`, phone-only ActionBar
- Generated routes: `/icon.svg`, `/opengraph-image`
- Leads: the Quote form composes a WhatsApp message (or copies it when `NEXT_PUBLIC_WHATSAPP_NUMBER` is unset)

## Baseline scores (local production build)

| | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Mobile | 94 | 100 | 100 | 100 |

No console errors and no horizontal scroll at 375, 768 or 1440 px.

## Problems, in priority order

| # | Problem | Fix | Handled by |
|---|---|---|---|
| 1 | Hero is a full screen of flat navy, with the headline pushed to the bottom and no image (the photo slot was empty) | Licensed stand-in hero photo, full-bleed, with a scrim that keeps the headline readable | Builder; references from 21st.dev "Facts Hero" |
| 2 | No real imagery anywhere; both photo slots were empty | Two Unsplash photos, cropped and converted to WebP, flagged as stand-ins in `src/config/images.ts` | Builder |
| 3 | Pricing section forced to a full screen, leaving a large empty band under the table | `section-fit`, table on a raised panel, product cards on phones | Builder; 21st.dev comparison-table references |
| 4 | FAQ is text only; the design check flagged it as "text-only" | Film-application photo in the left column, with an honest "illustrative photo" caption | Builder |
| 5 | Logo is plain text, although the client catalogue has a three-chevron mark | SVG mark redrawn from the catalogue, next to the wordmark | Builder |
| 6 | Motion limited to one CSS headline animation; no scroll feedback | GSAP + ScrollTrigger entrance, scroll reveals and hero parallax; transform and opacity only; off under reduced motion | Builder |
| 7 | Flat surfaces with no depth tokens | Shadow, radius-l, glass and power3 easing tokens | Builder |
| 8 | Brand link's accessible name differs from its two-line visible text (Lighthouse `label-content-name-mismatch`) | Left as is: the name starts with the visible words, so WCAG 2.5.3 is met; no score impact | n/a |

## What was already good, and kept

- Accessible form: error summary, field-level errors, live status, focus management
- Pricing data, terms and the WhatsApp message composer
- Skip link, focus rings, keyboard-safe mobile menu, 44 px tap targets
- Metadata, canonical URL, Open Graph image

## Sections the brief listed that this site does not have

Trust logos, process, testimonials and services do not exist on the site. They were **not** added: the project rule is to use only verified client content, and testimonials or logos would have to be invented.

## UI references (21st.dev)

- Hero: [Facts Hero](https://21st.dev/@sajad/components/facts-hero), a dark hero with a photo and a frosted fact card
- Hero: [Editorial Image Hero](https://21st.dev/@felipemenezes098/components/hero-07)
- Pricing: [Comparison Table](https://21st.dev/@mohammadshehadeh/components/comparison-02)
- Pricing: [Feature Comparison Table](https://21st.dev/@olewandowski1/components/comparison-3)
- FAQ: [Accordion](https://21st.dev/@boardui/components/accordion)

Only structure and ideas were taken from these. No component code was installed, because the project does not use shadcn or Tailwind.
