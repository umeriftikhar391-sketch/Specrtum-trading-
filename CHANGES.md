# Catalogue restructure (branch `revamp/premium-ui`)

## 2026-12-30: client feedback

- Supply only: installation wording removed; partners install the film.
- About: client's own company text replaces the TODO box.
- Series 50 thickness shown as 7.5 mil at the client's request (the 3M brochure states 185 micron).
- "Recommended" badge and highlight removed from tables and cards.
- Contact: quote, call and WhatsApp buttons. Number and email still to be supplied.
- New Installer Network page.

Built from the owner's notes and the 3M window film data sheets.

## What changed

- **Four product categories**, each with its own page under `/films/`:
  - Paint Protection Film: Series 50, Series 100 and Scotchgard™ Pro Series 200.
  - Automotive Window Film: Crystalline, Ceramic IR, Color Stable IR and FX-ST.
  - Car Wrap Film: ranges are quoted on request.
  - Protection Wrap Film (colored PPF).
- **Dealer statement** on Home, Films, About and in the footer: "Spectrum Trading is an Authorized Dealer for 3M™ Personal Auto Products…".
- **Series 150 removed.** `/films/series-150` redirects to `/films/paint-protection-film`.
- **Gallery removed.** `/gallery` redirects to `/films`.
- **No prices anywhere.** The pricing table, roll prices, PKR text and the schema `priceRange`/`offers` are gone. Every product has a Get a Quote button, and roll enquiries now ask for a price.
- **Product bulletins and data sheets.** Nine 3M PDFs are in `public/docs/` and linked from each product page, each category page and the Warranty page.
- **Window film pages** have an "At a glance" spec table, a per-shade performance table and a four-film comparison.
- **Product page clean-up.** The Series 50 "brochure" note and the empty "Specifications not published" section are gone; a spec section only appears when 3M publishes figures.
- **Quote form.** Product is chosen first, grouped by category. The coverage question only appears for PPF and Protection Wrap Film.
- **Mega menu.** It now shows the four categories, each with its products.
- **Warranty page.** It now covers window film (limited lifetime) and links the 3M warranty document.
- **FAQ additions:** window film and phone/GPS signal, how dark window film can be, and car wrap film versus Protection Wrap Film.
- **Photos.** Six new free photos, credited in `public/images/CREDITS.md`.

# Earlier: Redesign v2

Branch `redesign-v2`, one commit per section, starting from the baseline commit on `main`.

## Results

| Check | Before | After |
|---|---|---|
| Lighthouse mobile (Perf / A11y / BP / SEO) | 94 / 100 / 100 / 100 | 95 / 100 / 100 / 100 |
| Lighthouse desktop | n/a | 100 / 100 / 100 / 100 |
| Console errors (375, 768, 1440 px) | 0 | 0 |
| Horizontal scroll | none | none |
| Images without alt text | n/a (no images) | 0 |

Functional checks, all passing:

- Every in-page link resolves.
- Pricing "Enquire About This Roll" preselects the film.
- Coverage cards preselect the coverage.
- An empty submit shows the error summary.
- A valid enquiry is copied.
- The FAQ opens.
- The mobile menu opens and closes.
- The phone quote bar appears mid-page.
- Under reduced motion nothing is transformed or hidden.
- With JavaScript off all content is visible.

Title, description, canonical, Open Graph, Twitter card, H1, section IDs and URLs are unchanged.

Screenshots: `screenshots/before/`, `screenshots/after/`, `screenshots/after-reduced-motion/` (375, 768 and 1440 px, full page).

## Changes by section

| Section | Change | Files |
|---|---|---|
| Tokens | Shadows, `--radius-l`, `--glass`, `--ease-power3` (matches GSAP power3.out) | `src/app/globals.css` |
| Logo | Three-chevron mark redrawn from the catalogue, beside the wordmark (header and footer) | `Wordmark.tsx`, `Wordmark.module.css` |
| Hero | Full-bleed photo with scrim, frosted price card, GSAP entrance (lines rise from masks, then lead, buttons and card), subtle scroll parallax | `Hero.tsx`, `Hero.module.css`, `Motion.tsx`, `layout.tsx` |
| Coverage | Interactive diagram kept, given depth; card hover lift and shadow; scroll reveals | `Coverage.tsx`, `CoverageExplorer.tsx`, `Coverage.module.css` |
| Pricing | Table on a raised panel, the row's button turns primary on hover, larger prices, product cards on phones; the empty full-screen band is gone | `Pricing.tsx`, `Pricing.module.css` |
| FAQ | Film-application photo with an "illustrative photo" caption; reveals | `Faq.tsx`, `Faq.module.css` |
| Quote | Brand-blue glow background, raised form card, reveals; form logic untouched | `Quote.module.css`, `EnquiryComposer.tsx` (attributes only), `EnquiryComposer.module.css` |
| Removed | `Reveal.tsx` and its CSS; GSAP reveals replace them | |

## Motion details

- `gsap` 3 + ScrollTrigger in one client component, `src/components/Motion.tsx`.
- Only transform and opacity are animated, so there is no layout shift.
- Hero entrance: 0.8 s lines with a 0.12 s stagger, then items at 0.6 s; ease `power3.out`.
- Scroll reveals: 0.7 s fade and 28 px rise, batched, played once.
- Elements already on screen at load are never hidden.
- Reduced motion: the inline script in `layout.tsx` never adds `.motion`, and GSAP only runs inside `matchMedia('(prefers-reduced-motion: no-preference)')`.
- Failsafe: if the motion script never runs, `.motion-ready` is added after 2.5 s and everything shows.
- Skipped on purpose:
  - Number counters: animated prices would be read out mid-change by screen readers.
  - Logo marquee: there are no real partner logos to show.

## Images

| File | Use | Source | Size |
|---|---|---|---|
| `public/images/hero-ppf-gloss-black-car.webp` | Hero, 2400×1500 | [Unsplash](https://unsplash.com/photos/a-black-car-is-parked-in-a-garage-afnQQfeMjUs) | 88 KB |
| `public/images/ppf-film-application.webp` | FAQ, 1600×2000 | [Unsplash](https://unsplash.com/photos/green-porsche-911-parked-in-garage-nDlIe54btMg) | 272 KB |

- Both photos are free under the Unsplash License.
- `next/image` serves AVIF/WebP at responsive widths.
- The hero image has priority loading; the FAQ image lazy-loads.
- Both are flagged with `stockCredit` in `src/config/images.ts`.

## Skills: what actually ran

- **21st.dev search** (`21st-ui-reference` role): ran. References are listed in `AUDIT.md`.
- **RuFlo AI team** (`/team-start`, `/team-remember`, `/team-board`, `/team-review`): not run. The connector needed a fresh sign-in and refused every call, so no team, task or memory records exist. The plan, audit and review live in this file and `AUDIT.md` instead.
- **Not loaded:** ui-ux-pro-max, impeccable, hallmark, taste-skill, design-system, bang-motion, image. Their checks were done by hand:
  - accessibility and contrast
  - reduced motion
  - transform/opacity-only motion
  - image optimisation and alt text
  - the 375/768/1440 layout passes
- **bang-motion** targets cinematic video-style pieces. Scroll motion for this site was written directly with GSAP.

## What you still need to do

1. **Replace the two stand-in photos with real Spectrum Trading work.** Put the files in `public/images/` and update `src` and `alt` in `src/config/images.ts`. Remove `stockCredit` so the FAQ caption disappears.
   - Hero: landscape, at least 2400×1500, a glossy car, front three-quarter.
   - FAQ: portrait 4:5, at least 1600×2000, film being fitted.
2. **Logo:** send the original logo file (SVG preferred) to replace the redrawn mark in `Wordmark.tsx`. `src/app/icon.svg` and the OG image still use the old simple mark.
3. **Set `NEXT_PUBLIC_WHATSAPP_NUMBER`** in your host's environment. Until then the form shows "Copy Enquiry" instead of "Continue on WhatsApp".
4. **Set `NEXT_PUBLIC_SITE_URL`** to the live domain. Canonical and Open Graph URLs currently fall back to `http://localhost:3000`.
5. **Git author:** these commits use the placeholder identity `Spectrum Trading <dev@localhost>`. Before pushing, set your own:

   ```bash
   git config user.name "Your Name"
   git config user.email "you@example.com"
   git rebase --root --exec "git commit --amend --no-edit --reset-author"
   ```

6. **`screenshots/`** is committed for review (about 8 MB). Delete it before deploying if you don't want it in the repo.
