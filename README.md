# Spectrum Trading — PPF site

One-page Next.js (App Router) site for 3M™ paint protection film installation quotes and Gloss Collection roll enquiries.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm run build
```

## Where things live

- `src/config/business.ts` — verified contact details (WhatsApp number comes from the environment)
- `src/data/films.ts` — products, sizes and prices from the catalogue
- `src/config/images.ts` — photo slots; set `src` to an approved file in `public/images/`
- `src/components/EnquiryComposer.tsx` — client-side quote composer

## Before launch

1. Set `NEXT_PUBLIC_WHATSAPP_NUMBER` (international format, digits only). Without it the quote button falls back to **Copy Enquiry**.
2. Set `NEXT_PUBLIC_SITE_URL` to the live domain (canonical and Open Graph URLs).
3. Add approved photos to `public/images/` and set `src` in `src/config/images.ts`:
   - `hero`: vehicle, front three-quarter, clean hood reflection (landscape, ≥ 2400 × 1500)
   - `application`: film being applied to a panel (portrait 4:5, ≥ 1600 × 2000)
4. Replace the text wordmark (`src/components/Wordmark.tsx`) and `src/app/icon.svg` with the original logo files (SVG preferred).
