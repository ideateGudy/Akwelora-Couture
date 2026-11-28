# Akwelora Couture

**African Heritage. Global Elegance.**

Frontend-only Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and GSAP marketing and bespoke catalogue website for **Akwelora Couture** in Lagos, Nigeria. Designed to convert visitors into WhatsApp enquiries and private fitting appointments without collecting or storing personal data on any server.

---

## Getting Started

```bash
npm install
npm run dev
```

### Verification Commands

```bash
npm run lint                # ESLint
npm run typecheck           # TypeScript (--noEmit)
npm run build               # Production build
npm run check:placeholders  # Lists remaining TODO(client) values
node scripts/verify-images.mjs  # Confirms all referenced & manifest images exist
```

---

## Project Structure

```text
src/
├── app/            # App Router pages (/, /collections, /collections/[slug], /bespoke-process,
│                   #   /about, /book-a-fitting, /contact, /journal, /journal/[slug], /faq,
│                   #   /size-guide, /privacy-policy, /terms, /cookie-policy, sitemap, robots, manifest)
├── components/     # UI sections, modals (Lightbox, ExploreGalleryModal), nav, footer, consent banner
├── config/site.ts  # Business config (contacts, address, socials, SEO defaults)
├── data/           # Typed business data (designs, reviews, journal, faq, process, measurements, pricing)
├── lib/            # gsap.ts, reveal.ts, whatsapp.ts, format.ts, consent.ts, jsonld.ts
└── types/          # Domain TypeScript types
public/
├── brand/          # 512x512 monogram SVG export
├── images/         # WebP catalogue & feature photography + video posters
└── videos/         # 100% intra-frame desktop & mobile scroll-scrubbed MP4s
reference/          # Raw 1080p source clips (gitignored)
scripts/            # encode-hero.sh, encode-section.sh, verify-images.mjs, check-placeholders.mjs
docs/               # STACK.md, VIDEO.md, IMAGE-PROMPTS.md, IMAGES-README.md, IMAGE-MANIFEST.json
```

---

## Editing Content

All editable business data lives in two places:

1. **`src/config/site.ts`** — brand tagline, `siteUrl`, WhatsApp number, phone, email, studio address, opening hours, social links, Google review URL/rating/count, and legal entity details.
2. **`src/data/*.ts`** — `designs.ts` (15 seeded designs), `reviews.ts` (sample placeholders), `journal.ts`, `faq.ts`, `process.ts`, `measurements.ts`, and `pricing-guide.ts`.

### Adding a New Design & Images

1. Save images under `public/images/collections/<design-slug>/<category>-1.webp`, where `<category>` is one of:
   `front`, `back`, `fabric`, `embroidery`, `styling`.
2. Add the design entry in `src/data/designs.ts` using `published: true` and descriptive `alt` text.
3. Run `node scripts/verify-images.mjs` to confirm every image path resolves on disk.

---

## Video Pipeline

- Raw 1080p clips go in `reference/hero-raw.mp4` and `reference/section-raw.mp4`.
- Encoded outputs go in `public/videos/` (`hero.mp4`, `hero-mobile.mp4`, `section.mp4`, `section-mobile.mp4`) alongside first/last frame posters in `public/images/`.
- Full commands, size budgets (`<= 12 MB` desktop, `<= 5 MB` mobile), and the mandatory `ffprobe` 100% `I`-frame verification are documented in [`docs/VIDEO.md`](docs/VIDEO.md).

```bash
bash scripts/encode-hero.sh reference/hero-raw.mp4
bash scripts/encode-section.sh reference/section-raw.mp4
```

---

## Theme, Motion & Skills Notes

- **Theme & Tokens:** Defined in `src/app/globals.css` and `DESIGN.md` §2 (ivory `#FAF6EE`, obsidian `#0B0A09`, champagne gold `#B8964F` / `#D9BC7C`, sparing oxblood `#54232B`). Dark architectural bands (`hero`, `showcase`, `CTA band`, `footer`) use `--band-*` tokens so they remain obsidian in both light and dark modes.
- **Motion Budget:** GSAP (`gsap`, `@gsap/react`, `ScrollTrigger`) is the only animation library. Section reveals stay within `<= 24px` translate, `500–700ms`, `power2.out`, animating `transform` and `opacity` only. `prefers-reduced-motion: reduce` disables scrub, pinning, and marquee motion.
- **Skills Policy:** Local skills are governed by `DESIGN.md` §5. `.agent/**` is excluded in `eslint.config.mjs` and `tsconfig.json`.

---

## Pre-Launch Checklist

Run `npm run check:placeholders` and complete every item below before going live:

- [ ] Replace every `TODO(client)` in `src/config/site.ts`: `siteUrl`, `whatsapp` (`234...`), `phoneDisplay`, `phoneTel`, `email`, `address`, `openingHours`, `instagram`, `facebook`, `tiktok`, `googleReviewUrl`, `rating`, `reviewCount`, `legalEntity`, `registeredAddress`, `privacyEmail`.
- [ ] Review `src/data/designs.ts` (`startingPrice`, `leadTime`, descriptions), `src/data/process.ts` (timeframes), `src/data/faq.ts` (deposit, client-fabric, and courier policies), and `src/data/about.ts` (Creative Director name and biography).
- [ ] Replace all `isPlaceholder: true` sample testimonials in `src/data/reviews.ts` with genuine customer feedback.
- [ ] **Legal review:** Have `/privacy-policy`, `/terms`, and `/cookie-policy` reviewed by a qualified Nigerian data-protection professional (NDPA 2023 compliance) before launch.
- [ ] Configure a privacy-compliant newsletter service (double opt-in) in `src/components/NewsletterSignup.tsx` if email collection is desired.
- [ ] Set your production domain in `siteConfig.siteUrl` so `sitemap.xml`, `robots.txt`, `metadataBase`, and JSON-LD URLs resolve to your live domain.
- [ ] Run a final production Lighthouse check on mobile and desktop (`LCP < 2.5 s`, `CLS < 0.1`).
