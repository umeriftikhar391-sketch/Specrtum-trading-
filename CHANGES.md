# Redesign v2: what changed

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
