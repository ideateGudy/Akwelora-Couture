# PRD.md — Akwelora Couture website

**Product:** Premium, cinematic marketing and catalogue website for Akwelora Couture, a luxury bespoke fashion house in Lagos, Nigeria (traditional African and contemporary Western outfits for men and women).
**Tagline:** African Heritage. Global Elegance.
**Goal of the site:** Convert visitors into genuine **WhatsApp enquiries and custom orders**, while presenting craftsmanship at the level of an international fashion house.
**Stack:** Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + GSAP (`gsap`, `@gsap/react`) + `lucide-react`. Frontend-only.

> Read `DESIGN.md` first. It defines tokens, typography, motion budget, skills routing and engineering rules. If this file and a skill disagree, this file and `DESIGN.md` win.

---

## Rules for the agent

1. **One task at a time, in order: T0, T1, T2 …** Each task is one section or feature.
2. At the start of every task, post **"Loading: X, Y"** (max 2–3 skills, taken from `DESIGN.md` §5.4). Install a missing skill only then, following the Antigravity rules in `DESIGN.md` §5.1 (copy only the skill folder to `.agent/skills/<name>/`, delete nested `.git`, read `SKILL.md` first, never run an install script unread).
3. At the end of every task: meet the **Definition of done** in `DESIGN.md` §7, tick the task's checkbox, post a 3-line summary, then **STOP and wait for the user to reply "next".** Never start the following task on your own.
4. **Latest stable of everything** (`@latest`; verify with `npm view <pkg> version` and `npm ls --depth=0`).
5. Business data lives only in `src/config/site.ts` and `src/data/*.ts`, typed in `src/types/`. Missing or invented values are marked `TODO(client)`. Never fabricate contact details, prices, addresses, reviews or ratings.
6. **Dev-only image stand-ins:** until T25, use a single helper `devImage(label)` (flat palette-coloured block, never an SVG illustration of a product) so every stand-in can be found and replaced. **T25 must leave zero stand-ins.**
7. Verify every visual task with Playwright at **390 / 768 / 1440 px** (screenshots, console errors, horizontal overflow, tap targets) before ticking its box.
8. If a required input is missing (for example `reference/hero-raw.mp4` at T5), **stop and ask**; do not invent it.

### Routes

`/` · `/collections` · `/collections/[slug]` · `/bespoke-process` · `/about` · `/book-a-fitting` · `/contact` · `/journal` · `/journal/[slug]` · `/faq` · `/size-guide` · `/privacy-policy` · `/terms` · `/cookie-policy`

### Target folder layout (create progressively)

```
.agent/skills/            (installed on demand, excluded from lint/tsc)
docs/VIDEO.md
reference/hero-raw.mp4, reference/section-raw.mp4
scripts/encode-hero.sh, scripts/encode-section.sh
public/videos/, public/images/
src/app/ (routes), src/components/, src/config/site.ts,
src/data/*.ts, src/lib/ (gsap.ts, whatsapp.ts, format.ts, reveal.ts), src/types/
```

---

## T0 — Project setup and guardrails

**Goal:** A clean, lint-passing Next.js 16 app in the current empty folder with every guardrail in place before any UI exists.
**Skills to load:** andrej-karpathy-skills · ui-ux-pro-max-skill

**Requirements**
- Create the app in the **current folder** with `create-next-app@latest` (TypeScript, App Router, Tailwind v4, ESLint, `src/` dir, import alias `@/*`). Install `gsap`, `@gsap/react`, `lucide-react` at `@latest`.
- Record installed versions (`npm ls --depth=0`) in `docs/STACK.md` and read the upgrade guide of the installed Next major.
- Exclude `.agent/**` in `eslint.config.mjs` and `tsconfig.json`.
- Enable `cacheComponents: true` in `next.config` if supported by the installed version, and apply the DESIGN.md §6.6 rules (no `new Date()` in normal Server Components; `Suspense` around `await params` and `useSearchParams()` users).
- Delete unused template SVGs (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`). Strip nested `.git` inside `.agent/skills/*`.
- Create the empty folder structure and `.gitignore` (ignore `reference/*.mp4` and `_image-review/`, keep `.gitkeep`).
- Add scripts: `lint`, `typecheck`, `build`. Add a Prettier config only if it adds no friction.
- Create `docs/VIDEO.md`, `scripts/` and `reference/` placeholders (content comes at T5).

**Done when**
- [x] `npm run lint`, `npm run typecheck` and `npm run build` pass on the bare app
- [x] `.agent/**` excluded from lint and tsc; only the root `.git` exists
- [x] Template SVGs deleted; versions recorded in `docs/STACK.md`

---

## T1 — Design foundation

**Goal:** Tokens, fonts, theme, scrollbar and shared GSAP utilities so every later task inherits the brand.
**Skills to load:** ui-ux-pro-max-skill · awesome-design-md (reference) · gsap-skills

**Requirements**
- `globals.css`: semantic tokens exactly as in `DESIGN.md` §2 (light, `html.dark`, and the `--band-*` tokens). Expose to Tailwind via `@theme inline`. Fluid type scale from §3.2.
- `next/font/google`: **Bodoni Moda** (`--font-display`) and **Manrope** (`--font-sans`) with fallbacks.
- Pre-paint inline theme `<script>` in `<head>` (localStorage, then `prefers-color-scheme`); `suppressHydrationWarning` on `<html>`.
- 5px custom scrollbar in champagne gold: `::-webkit-scrollbar` rules plus Firefox `scrollbar-width`/`scrollbar-color` inside `@supports (-moz-appearance: none)`.
- `scroll-behavior: smooth` with `data-scroll-behavior="smooth"` on `<html>`; global focus-ring style; skip-to-content link; `prefers-reduced-motion` base rules.
- `src/lib/gsap.ts` (register plugins once), `src/lib/reveal.ts` (shared self-healing `revealOnScroll()` with `onEnter`, `onEnterBack`, `onRefresh` viewport check), and a `RouteTransition` that only resets scroll and calls `ScrollTrigger.refresh()` (never transform/opacity on the wrapper).
- A temporary `/` style-guide view (removed or hidden at T29) showing tokens, type scale, buttons (primary/secondary/band) and focus states in light and dark.

**Done when**
- [x] Light and dark tokens match DESIGN.md; no flash of wrong theme on reload
- [x] Fonts load via `next/font`; 5px gold scrollbar works in Chromium and Firefox
- [x] `revealOnScroll()` and `RouteTransition` exist and are used nowhere that breaks pinning
- [x] Contrast of text/button pairs verified AA in both modes

---

## T2 — Config, types, data scaffolding and WhatsApp system

**Goal:** All editable business data and the conversion helper in place, typed, with honest placeholders.
**Skills to load:** andrej-karpathy-skills · ponytail · Nigeria_vibe_compliance

**Requirements**
- `src/config/site.ts`: name, tagline, `siteUrl`, locale `en-NG`, currency NGN, `whatsapp`, `phoneDisplay`, `phoneTel`, `email`, `address`, `instagram`, `facebook`, `tiktok`, `googleReviewUrl`, `rating`, `reviewCount`, `mapEmbed`. All unknown values are `"TODO(client)"` with a `// TODO(client)` comment. Add a dev-only console warning listing remaining placeholders.
- `src/types/`: `Design`, `DesignCategory` (the six exact categories), `Audience`, `GalleryCategory` (`front | back | fabric | embroidery | styling`), `Review`, `JournalPost`, `FaqItem`, `ProcessStep`, `MeasurementGuide`.
- **15 seeded designs** in `src/data/designs.ts` across all six categories, covering Men, Women and Unisex, with varied occasions and fabrics (aso-oke, brocade, French lace, silk, velvet and similar). Realistic names, descriptions, lead times. `startingPrice: "on-request"` by default (any figure is `TODO(client)`). Gallery fields reference `devImage()` for now, with alt text written.
- Also scaffold: `reviews.ts` (clearly marked sample placeholders with `isPlaceholder: true`), `journal.ts` (3–4 seed posts), `faq.ts`, `process.ts`, `measurements.ts`, `pricing-guide.ts`.
- Data-access functions only (`getDesigns`, `getDesignBySlug`, `getFeaturedDesigns`, `getReviews`, `getJournalPosts`…) so a CMS can replace them later.
- `src/lib/whatsapp.ts`: `buildWhatsAppUrl({ intent, design?, extra? })` for intents `consultation`, `custom-order`, `design-enquiry`, `book-fitting`, `general`, returning a properly encoded `wa.me` URL with polite pre-filled English messages. `src/lib/format.ts`: ₦ via `Intl.NumberFormat("en-NG")`, `+234` helpers.

**Done when**
- [x] 15 designs typed and valid across all six categories and three audiences
- [x] `buildWhatsAppUrl` returns correct encoded URLs for every intent (unit-checked in a small script or test)
- [x] No invented contact detail, price or review presented as real; every gap is `TODO(client)`

---

## T3 — Logo and monogram

**Goal:** A refined, printable, embroiderable brand mark as inline SVG.
**Skills to load:** taste-skill · impeccable

**Requirements**
- `<Logo tone="auto" | "light" | "dark" />`: `AKWELORA` in elegant spaced serif capitals, smaller widely spaced `COUTURE` beneath, a thin champagne-gold needle/thread line threading through the letter A. Hand-built SVG, no external font dependency in the SVG (convert text to paths or use the loaded display font consistently and test the fallback).
- `<Monogram />`: simplified **AC** mark for favicon, social avatar, garment labels, packaging and embroidery. Flat shapes, minimal detail, **max 2 colours** (gold on black or black on gold), stroke widths that survive embroidery.
- `src/app/icon.svg` (favicon) and an export of the monogram as a 512×512 SVG in `public/brand/` for social avatars.
- A `/brand` preview route is allowed only until T29 (remove then): shows logo on ivory, obsidian, and a black "packaging" swatch, plus the monogram at 16, 32, 64 and 512 px.

**Done when**
- [x] `tone="auto"` follows light/dark; light variant is forced on dark bands
- [x] Logo and monogram legible at 16px (monogram) and 120px wide (logo)
- [x] Looks elegant in gold on black and in a single-colour embroidery simulation

---

## T4 — Layout shell: nav, theme toggle, footer, floating WhatsApp button

**Goal:** The persistent frame of the site.
**Skills to load:** ui-ux-pro-max-skill · transitions.dev · taste-skill

**Requirements**
- Root layout with landmarks (`header`, `main#content`, `footer`), skip link, `RouteTransition`.
- **Navbar:** Logo (`tone="auto"`, but light variant over the dark hero), links: Collections, Bespoke Process, About, Journal, Contact; primary **WhatsApp** button; `ThemeToggle` (labelled, keyboard operable). Transparent over the hero, solid `--surface` after scroll. Mobile: accessible full-screen menu (focus trap, Esc, `aria-expanded`), 44px targets.
- **Footer** (dark band, `--band-*` tokens always): Logo (light), tagline, link groups (Collections categories, Company, Help: FAQ, Size Guide, Book a Fitting; Legal: Privacy, Terms, Cookie Policy, "Manage cookie preferences" placeholder), contact block (from `site.ts`, placeholders shown honestly as "Contact details coming soon" when `TODO(client)`), social icons (hidden if `TODO(client)`), dynamic year via an async Server Component with `"use cache"`.
- **Floating WhatsApp button** (bottom-right, 48px min, safe-area aware, primary gold, accessible label), hidden while the mobile menu or a modal is open.
- Subtle entry transitions within the motion budget.

**Done when**
- [x] Nav works with keyboard and touch; mobile menu traps focus and closes on Esc
- [x] Footer stays rich dark in both themes; year renders without `new Date()` in a normal Server Component
- [x] Floating button never covers content controls or the iOS home indicator

---

## T5 — Video pipeline (encode and scripts)

**Goal:** Crisp, instantly scrubbable video assets and the tooling to regenerate them.
**Skills to load:** gsap-skills · andrej-karpathy-skills
**Inputs required:** `reference/hero-raw.mp4` and `reference/section-raw.mp4` (1080p, 16:9, about 6 s). **If missing, stop and ask.**

**Requirements**
- `scripts/encode-hero.sh` and `scripts/encode-section.sh` (each takes the raw path) run the desktop encode (**1600px wide, ≤ 12 MB**), the mobile encode (**1080px wide, ≤ 5 MB**), and the verification, using the exact ffmpeg flags in `DESIGN.md` §6.5: `-g 1 -keyint_min 1 -sc_threshold 0 -bf 0 -x264-params keyint=1:min-keyint=1:scenecut=0 -pix_fmt yuv420p -movflags +faststart`, no audio.
- Verify **zero P/B frames** with the `ffprobe … | sort | uniq -c` check (output must show only `I`). If a file is over budget, raise `-crf` slightly; never remove keyframe flags. Scripts exit non-zero on failure.
- Outputs: `public/videos/hero.mp4`, `hero-mobile.mp4`, `section.mp4`, `section-mobile.mp4`; posters `public/images/hero-poster.jpg`, `hero-poster-end.jpg`, `section-poster.jpg`, `section-poster-end.jpg` (first and last frames).
- `docs/VIDEO.md`: how to regenerate, size budgets, the verification command, and what to do if a new raw clip is over budget.

**Done when**
- [x] Both videos exist in desktop and mobile versions within size budgets
- [x] Verification shows only `I` frames for all four files
- [x] Four posters exist; `docs/VIDEO.md` and both scripts work from a clean checkout

---

## T6 — Hero section (scroll-scrubbed video)

**Goal:** The first impression: thread becomes an embroidered agbada as the visitor scrolls.
**Skills to load:** gsap-skills · taste-skill · playwright-cli

**Requirements**
- Dark band hero, `100svh`. `<link rel="preload" as="image" href="/images/hero-poster.jpg" fetchPriority="high" />` in the head.
- Video: muted, `playsInline`, never autoplayed; `currentTime` driven by scroll with GSAP ScrollTrigger (down = forward, up = backward); wait for `loadedmetadata`; clamp to `[0, duration - 0.05]`; update inside `requestAnimationFrame` only when time changed ≥ 1/30 s; mobile source below 768px via `gsap.matchMedia()`; ignore mobile resize jumps.
- Stability (mandatory): keep `activeTl` inside `gsap.matchMedia()` and **kill it in the `mm.add()` cleanup** (`activeTl?.scrollTrigger?.kill(); activeTl?.kill();`); before pinning, `window.scrollTo({ top: 0, behavior: "instant" })`; `refreshPriority: 1`; call `ScrollTrigger.refresh()` right after creating the pin.
- Reduced motion or video error: static end-frame poster, no pin.
- Content over the video (never covering the garment): eyebrow, headline in Bodoni (suggested: "African Heritage. Global Elegance."), one short supporting line, primary WhatsApp button ("Book a consultation"), secondary "View collections". Copy fades in/out only within the motion budget.
- **Scroll cue is an accessible `<button>`** (`min-h-[44px]`, visible focus ring) that smoothly scrolls to `[data-hero-next]`.

**Done when**
- [x] Scrubbing is smooth both directions on desktop and a real phone viewport; no stutter on reverse
- [x] Works under React StrictMode, client navigation back to `/`, and reduced motion
- [x] LCP < 2.5 s on mobile emulation; no CLS from the hero

---

## T7 — Home: brand statement and featured collections

**Goal:** Establish the brand, then show the work.
**Skills to load:** impeccable · taste-skill · reverse-engineer-marketing

**Requirements**
- Anchor element `[data-hero-next]` is the section start.
- **Brand statement:** an editorial block (large Bodoni statement, short supporting paragraph) about African heritage meeting global tailoring. Eyebrow, generous whitespace, optional single gold hairline.
- **Featured collections:** a spaced editorial grid or horizontal strip of 4–6 featured designs from data (image, name, category, "Price on Request" or ₦ starting price), linking to detail pages, each with a secondary WhatsApp enquiry affordance. Link "View all collections".
- Category entry points for the six categories (image tiles or typographic list) linking to `/collections?category=…`.
- Entrance animations only via `revealOnScroll()` (≤ 24px, 500–700 ms, `power2.out`).

**Done when**
- [x] Section reads as editorial luxury in light and dark; AA contrast; no horizontal overflow at 390 px
- [x] Links, query-string category links and WhatsApp URLs work
- [x] Nothing stays at `opacity: 0` after client navigation

---

## T8 — Home: services and bespoke process teaser

**Goal:** Explain what Akwelora makes and how a commission works, briefly.
**Skills to load:** impeccable · taste-skill

**Requirements**
- **Services:** Traditional and native (agbada, senator, native attire), Western tailoring (suits), Gowns and bridal, Occasion wear. Short copy each, tone per `DESIGN.md` §1.
- **Process teaser:** 4 steps (Consultation, Design and fabric, Measurements and fitting, Delivery) from `process.ts`, with a "See the full process" link to `/bespoke-process`.
- Pricing teaser: one calm sentence that pricing is bespoke, with link to the pricing guide section. **No invented prices.**
- One oxblood accent at most.

**Done when**
- [x] Copy is real (no lorem, no TBD), invented facts marked `TODO(client)` in data files
- [x] Layout verified at 390 / 768 / 1440 px
- [x] Reveal animations pass the motion budget

---

## T9 — Showcase scroll-video section (bridal gown)

**Goal:** The second signature moment: a locked-off wide frame of a bridal gown whose gold embroidery stitches itself as the visitor scrolls.
**Skills to load:** gsap-skills · taste-skill · playwright-cli

**Requirements**
- `ScrollVideoSection`, dark band, same scrub logic and stability rules as T6 (`matchMedia`, `activeTl` kill in cleanup, `refreshPriority`, `ScrollTrigger.refresh()` after pin, `100svh`, mobile source below 768px, rAF throttle ≥ 1/30 s).
- Sources: `section.mp4` / `section-mobile.mp4` with `section-poster.jpg` and `section-poster-end.jpg`. Reduced motion or error: static end-frame, no pin.
- Overlay copy (Bodoni) about embroidery and craft, with a WhatsApp CTA ("Commission a bridal gown") that appears near the end of the scrub. Copy must not cover the gown.
- Because the hero already pins, verify post-pin positions of every downstream section are correct after `ScrollTrigger.refresh()`.

**Done when**
- [x] Both directions scrub smoothly; no overlap or jump with the hero pin or later sections
- [x] Survives StrictMode and client navigation to `/` and back
- [x] Reduced-motion and video-error fallbacks verified

---

## T10 — Collections page: listing, search, filters, sort, pagination

**Goal:** A fast, shareable, keyboard-friendly catalogue for 15 designs.
**Skills to load:** ui-ux-pro-max-skill · taste-skill · playwright-cli

**Requirements**
- `/collections`: editorial page header, result count, grid (1 col at 390, 2 at 768, 3 at 1440).
- **Filters:** category (six exact categories), audience (Men / Women / Unisex), occasion, fabric (options derived from data), **search** (name, category, fabric, occasion). **Sort:** Newest first (default), Price: Low to High, Price: High to Low (`"on-request"` items sort last).
- **12 designs per page**; with 15 seeded designs, page 2 must work. State (filters, sort, search, page) in the **URL query string**; client component using `useSearchParams()` wrapped in `<Suspense fallback={...}>`.
- Mobile filter drawer (accessible, focus trap), "Clear filters", empty state with a WhatsApp custom-order prompt, loading skeleton, `aria-live` result count.
- Card (single image for now; T11 adds carousel/lightbox): image, name (links to detail), category, audience, "Price on Request" or ₦ amount, secondary WhatsApp "Enquire" button.

**Done when**
- [x] All filters, sort, search and pagination work and survive reload and back/forward
- [x] Keyboard-only use works; screen-reader labels and live region verified
- [x] No horizontal overflow at 390 px; `/collections` builds with Suspense boundaries

---

## T11 — Catalogue card gallery and lightbox

**Goal:** Multi-image cards that feel premium.
**Skills to load:** ui-ux-pro-max-skill · transitions.dev · gsap-skills

**Requirements**
- Each card shows **multiple images** per design with in-card **left/right arrow buttons**, **dot indicators**, and **touch swipe** left/right (no auto-advance).
- **Clicking the image opens a lightbox** (separate from clicking the title, which opens the detail page). Lightbox: focus trap, Esc to close, arrow-key navigation, swipe on touch, captions from alt text, returns focus to the trigger.
- Buttons are 44px targets with visible focus; images use `next/image` with correct `sizes`.
- Animations only `transform`/`opacity`, 500–700 ms, `power2.out`; reduced motion removes slides (instant swaps).

**Done when**
- [x] Arrows, dots, swipe, keyboard and lightbox all work and are independent of title navigation
- [x] Lightbox is accessible and restores focus
- [x] No layout shift when images change

---

## T12 — Design detail page

**Goal:** A persuasive page for each design that drives a custom-order enquiry.
**Skills to load:** ui-ux-pro-max-skill · taste-skill · transitions.dev

**Requirements**
- `/collections/[slug]` with `generateStaticParams`; `await params` wrapped in `<Suspense fallback={...}>`; `notFound()` for bad slugs.
- Layout: gallery (reusing T11 patterns), name (Bodoni), category and audience, key facts (occasion, fabric, estimated production lead time, starting price in ₦ or "Price on Request"), description, feature checklist (kept clean; item-specific photo tours live in the modal).
- **Primary WhatsApp button** ("Enquire about this design", intent `design-enquiry`) and **"Request a custom version"** (intent `custom-order`), both pre-filling the design name and category. Secondary: Book a Fitting, Instagram DM, call, from `site.ts`.
- Breadcrumbs; "You may also like" (same category) using data functions.
- Per-page metadata hooks ready for T27.

**Done when**
- [x] Both WhatsApp buttons produce correct pre-filled messages for the specific design
- [x] Unknown slug shows a proper not-found page; static params cover all 15 designs
- [x] Verified at 390 / 768 / 1440 px with no overflow

---

## T13 — Explore Gallery modal (categorised photo tour)

**Goal:** A premium, categorised photo tour on the detail page.
**Skills to load:** ui-ux-pro-max-skill · transitions.dev · gsap-skills

**Requirements**
- **"Explore Gallery"** button on each detail page opens a modal with tabs/pills: **Front view · Back view · Fabric details · Embroidery and finishing · Styling and full outfit**.
- Accessible dialog: `role="dialog"`, `aria-modal`, `aria-labelledby`, focus trap, Esc, focus returns to trigger, background scroll locked.
- Layout fix baked in: modal header and category pills use `shrink-0`; scrollable body uses `min-h-0 flex-1 overflow-y-auto` so pills are never clipped, including on short mobile viewports. Hide empty categories.
- Image navigation (arrows, keyboard, swipe), counter ("3 / 8"), WhatsApp CTA inside the modal footer.

**Done when**
- [x] Pills never clip at 390 × 667; body scrolls independently
- [x] Keyboard and screen-reader flow verified; focus returns correctly
- [x] Works for every design, including ones with fewer categories

---

## T14 — Bespoke Process page (with pricing guide)

**Goal:** Demystify a commission and explain how bespoke pricing works, without inventing prices.
**Skills to load:** impeccable · taste-skill · reverse-engineer-marketing

**Requirements**
- `/bespoke-process`: step-by-step editorial timeline (Consultation, Design and fabric selection, Measurements, First fitting, Second fitting and finishing, Delivery) from `process.ts`, with indicative timeframes marked `TODO(client)`.
- **Pricing guide section** (`#pricing`): what drives price (fabric, embroidery density, construction, lead time, fittings), "Starting prices" explained, and "Price on Request" explained, with a WhatsApp CTA to request a quote. **No invented numbers.**
- Closing CTA band (dark) with WhatsApp consultation.
- Reveal animations via `revealOnScroll()` only.

**Done when**
- [x] Page is content-complete with honest placeholders only where facts are missing
- [x] `#pricing` anchor works from the Home teaser and footer
- [x] No horizontal overflow at 390 px

---

## T15 — About page and designer profile

**Goal:** Tell the brand story and introduce the designer.
**Skills to load:** impeccable · taste-skill

**Requirements**
- `/about`: brand story (heritage and global standards), craft values, "About the Designer" profile section. The designer's name, bio, credentials and portrait are **not supplied**: use clearly marked `TODO(client)` content (a faceless atelier image rather than a fake portrait) and keep copy generic and truthful.
- Values/craft grid (materials: aso-oke, brocade, French lace, silk, velvet; hand-finishing; made-to-measure).
- Closing WhatsApp CTA.

**Done when**
- [x] No fabricated biography, awards, press mentions or credentials
- [x] Verified at 390 / 768 / 1440 px
- [x] All `TODO(client)` items listed in the data file header

---

## T16 — Book a Fitting page

**Goal:** A guided WhatsApp booking flow that collects nothing.
**Skills to load:** ui-ux-pro-max-skill · Nigeria_vibe_compliance

**Requirements**
- `/book-a-fitting`: explains what a fitting involves; a **form that never submits to a server**: outfit type, occasion/event date (optional), preferred day and time (optional), selected design (optional), a short note. Pressing **"Continue on WhatsApp"** builds a pre-filled message (`book-fitting` intent) and opens WhatsApp.
- Clear on-page notice: *"Nothing you type here is stored or sent to our servers. It only prepares a WhatsApp message that you send yourself."* Link to Privacy Policy. Do **not** ask for measurements, ID or payment details.
- Accessible labels, inline validation, 44px targets, keyboard friendly; state kept in memory only (no localStorage).
- Studio location summary uses placeholders (`TODO(client)`).

**Done when**
- [x] Generated WhatsApp message reflects all filled fields and is correctly encoded
- [x] No network request is made on submit (verified in Playwright)
- [x] Form fully operable by keyboard and screen reader

---

## T17 — Contact page and studio map placeholder

**Goal:** A clear contact page that is honest about missing details.
**Skills to load:** ui-ux-pro-max-skill · taste-skill

**Requirements**
- `/contact`: WhatsApp (primary), phone, email, Instagram DM, Facebook, TikTok, opening hours (`TODO(client)`), all from `site.ts`. When a value is `TODO(client)`, show "Coming soon" copy or hide the control; never show the literal placeholder to the public.
- **Studio map placeholder card** (static, no third-party embed). A real map embed may be added later only behind cookie consent.
- Short "What to include in your enquiry" guide (occasion, date, garment type).

**Done when**
- [x] No literal `TODO(client)` strings visible on the rendered page
- [x] No third-party requests on this page
- [x] Links use `tel:`, `mailto:`, `wa.me` correctly once real values are present

---

## T18 — FAQ page

**Goal:** Answer objections before they become drop-offs.
**Skills to load:** ui-ux-pro-max-skill · impeccable

**Requirements**
- `/faq`: grouped questions (Ordering and process, Fabrics and care, Fittings and measurements, Pricing and payment, Delivery and international orders, Privacy). Accessible accordion (`button` + `aria-expanded`, `aria-controls`, keyboard operable) built from `faq.ts`.
- Answers are honest and generic; specifics the client has not provided (deposits, timelines, shipping) are marked `TODO(client)`.
- `FAQPage` JSON-LD hook prepared for T27. Closing WhatsApp CTA.

**Done when**
- [x] Accordion fully keyboard and screen-reader accessible
- [x] Heights animate with `transform`/`opacity` only (or are instant), within motion budget
- [x] No invented policies presented as fact

---

## T19 — Size and Measurement Guide

**Goal:** An illustrated, educational guide with zero data collection.
**Skills to load:** ui-ux-pro-max-skill · taste-skill

**Requirements**
- `/size-guide`: how to take measurements for men's and women's garments (chest/bust, waist, hips, shoulder, sleeve, neck, inseam, outseam, length) with **hand-built inline SVG illustrations** (neutral outline figures, no faces, no photos of people). Toggle Men / Women (accessible tabs).
- Tips (what to wear, tape placement, ask a friend), and clear note that measurements are confirmed with the tailor at the fitting. **No measurement input fields that save anything.**
- CTA: "Book a Fitting" (WhatsApp).

**Done when**
- [x] SVGs have `<title>`/`aria` labels and adapt to light/dark tokens
- [x] Tabs are keyboard accessible
- [x] Page stores nothing (no localStorage, no network)

---

## T20 — Journal / Lookbook

**Goal:** An editorial section for stories and looks.
**Skills to load:** impeccable · taste-skill · ui-ux-pro-max-skill

**Requirements**
- `/journal`: editorial index (featured post large, others in a calm grid), category chips (Lookbook, Craft, Style Notes) filtering client-side without losing keyboard access.
- `/journal/[slug]` with `generateStaticParams`; `await params` in `<Suspense>`; article layout (Bodoni title, readable measure, pull quotes, in-article image gallery, related posts, WhatsApp CTA). Seed 3–4 original posts in `journal.ts` (real written copy, no plagiarised text); author is "Akwelora Couture".
- Reading time computed from content; dates formatted `DD/MM/YYYY` via helper (no `new Date()` in normal Server Components).

**Done when**
- [x] Index and article routes build statically and pass Suspense rules
- [x] Article typography is comfortable at 390 px (measure 60–72ch on desktop)
- [x] All copy original; invented facts marked `TODO(client)`

---

## T21 — Reviews section (marquee and All Reviews modal)

**Goal:** Social proof that is honest while real reviews are pending.
**Skills to load:** taste-skill · gsap-skills · ui-ux-pro-max-skill

**Requirements**
- Home section: **pausable two-row infinite GSAP marquee on both mobile and desktop** (pause on hover, focus and touch). Reduced motion: no movement, a static scrollable list.
- "Read more" and **"Read all reviews"** open an accessible **All Reviews modal** (focus trap, Esc, `aria-labelledby`, focus return).
- Reviews come from `reviews.ts` and are **clearly marked sample placeholders** with a visible label ("Sample reviews, replace with genuine customer feedback") while `isPlaceholder` is true. **Never copy another business's reviews.**
- Rating and count come from `site.ts`; **hide the rating line while they are `TODO(client)`**. Include a "Review us on Google" pill linking to `googleReviewUrl` (hidden while placeholder).

**Done when**
- [x] Marquee loops seamlessly in both rows and pauses on hover, focus and touch
- [x] Modal is accessible and the page behind does not scroll
- [x] Placeholder labelling is visible; no invented rating or count is displayed

---

## T22 — CTA band and newsletter UI

**Goal:** The closing conversion moment and a compliant, deferred newsletter.
**Skills to load:** taste-skill · ui-ux-pro-max-skill

**Requirements**
- **CTA band** (dark band, both modes): "Begin your commission" style statement with primary WhatsApp consultation button and secondary Book a Fitting. Reusable component used on Home, Process, About, FAQ, Journal.
- **Newsletter signup UI** (footer or above it): email field, explicit consent checkbox, link to Privacy Policy, accessible labels. **Submit does not collect or transmit anything:** it shows "Newsletter coming soon" until a privacy-compliant service is configured (`TODO(client)`). Do not store emails anywhere.

**Done when**
- [x] CTA band is identical in light and dark and passes contrast
- [x] Newsletter submit makes no network request and stores nothing (verified)
- [x] Consent checkbox and privacy link are keyboard accessible

---

## T23 — Legal pages and cookie consent

**Goal:** NDPA-aware policy pages and a compliant consent banner.
**Skills to load:** Nigeria_vibe_compliance · ui-ux-pro-max-skill

**Requirements**
- `/privacy-policy`, `/terms`, `/cookie-policy`: plain-English drafts per `DESIGN.md` §6.9. Business-specific facts (legal entity, registered address, privacy contact email, retention periods) are `TODO(client)`. Include a visible "Last updated" via a data constant (no `new Date()` in normal Server Components) and an internal note in the README that a qualified Nigerian data-protection professional must review before launch. Do not present drafts as legal advice.
- Privacy policy covers: no measurements or sensitive data stored by the site; WhatsApp as a third-party channel; NDPA 2023 rights and the right to complain to the Nigeria Data Protection Commission; GDPR wording for UK/EU visitors; international transfers; children; contact for requests.
- **Cookie banner:** necessary cookies only by default; **Accept** and **Reject non-essential** with equal visual weight; "Manage preferences" opens the same dialog; choice stored in `localStorage`; footer link reopens it. Nothing non-essential (analytics, pixels, embeds) loads before consent. Accessible, does not trap users in the page, respects floating button position.
- A tiny `consent` utility (`hasConsent("analytics")`) so any future script or embed can be gated.

**Done when**
- [x] Banner works by keyboard and screen reader; reject is as easy as accept
- [x] No third-party network requests before consent (verified in Playwright)
- [x] All three policies are linked from footer and banner and render without placeholders leaking as real facts

---

## T24 — Real photography swap-in (no placeholders left)

**Goal:** Replace every dev stand-in with the generated photorealistic images.
**Skills to load:** ui-ux-pro-max-skill · playwright-cli
**Inputs required:** the generated images in `public/images/<collection>/<slug>/<category>-<n>.webp` (from the image prompt manifest). Read `docs/IMAGES-README.md` and `docs/IMAGE-MANIFEST.json` first: they record the real aspect ratio (**3:4 portrait**, 1:1 macros, 16:9 landscape), the known gaps and the unpublished design. **If the images or those two files are missing, stop and ask.**

**Requirements**
- Wire every design's gallery in `designs.ts` to the real files listed in `docs/IMAGE-MANIFEST.json` (`front`, `back`, `fabric`, `embroidery`, `styling`) with **specific, descriptive alt text** (garment, fabric, detail shown). Categories with no file are simply omitted (the Explore Gallery hides empty categories). If the manifest ever lists a design under `unpublished_until_images_exist`, give it `published: false` and filter it out of every list, route and sitemap (currently none). Use `aspect-[3/4]` for cards, galleries and the lightbox.
- Replace stand-ins on Home, Journal, About, Process and the OG image source. Delete the `devImage()` helper and any unused assets.
- `next/image` with correct `sizes`, `priority` only above the fold, intrinsic dimensions to avoid CLS, WebP sizes within the stated targets.
- Run a script that fails if any `devImage(` reference remains or any referenced file is missing. Missing gallery categories listed under `missing` in the manifest are allowed; any other gap fails.

**Done when**
- [x] Zero `devImage(` references remain; the check script passes
- [x] Every gallery file referenced exists with meaningful alt text; the only absent images are the known gaps in `docs/IMAGE-MANIFEST.json`
- [x] Mobile LCP < 2.5 s and CLS < 0.1 re-verified with real images

---

## T25 — Route transitions and micro-interactions

**Goal:** Polish that stays inside the motion budget and never breaks pinning.
**Skills to load:** transitions.dev · gsap-skills

**Requirements**
- Hover/focus states on cards, buttons, links (colour, opacity, tiny transform), nav underline reveal, image hover zoom ≤ 1.04 with `transform` only, modal open/close transitions, button press feedback.
- `RouteTransition` remains **non-transforming**: it only resets scroll and calls `ScrollTrigger.refresh()`. Any page-level fade must target inner content blocks, never the page wrapper, never `opacity: 0` on `<main>`.
- All section entries use the shared `revealOnScroll()`; verify nothing stays hidden after client navigation (Home → Collections → Home).
- Everything respects `prefers-reduced-motion`.

**Done when**
- [x] No transform/opacity on the page wrapper; pinned sections still work after route changes
- [x] All animations ≤ 24px translate, 500–700 ms, `power2.out`, only `transform`/`opacity`
- [x] Reduced-motion run shows instant states and no marquee/scrub

---

## T26 — SEO, metadata and structured data

**Goal:** Search-ready pages without fabricated facts.
**Skills to load:** ui-ux-pro-max-skill · andrej-karpathy-skills

**Requirements**
- Metadata per route (title template `%s | Akwelora Couture`, description, canonical, Open Graph, Twitter card), generated OG image, `sitemap.ts`, `robots.ts`, `manifest`, favicon from the monogram.
- JSON-LD: `Organization`/`WebSite` (add `LocalBusiness`/`ClothingStore` fields only when a real address exists), `BreadcrumbList` on collections and detail, `Product` on design pages **without `offers.price` when "on-request"**, `FAQPage`, `Article` for journal posts. **Never output fabricated `aggregateRating`, reviews, address or phone data.**
- `lang="en-NG"` on `<html>`; heading order and landmarks audited on every route.

**Done when**
- [x] Structured data validates and contains no placeholder or invented values
- [x] Every route has unique title and description; sitemap lists all 14 route patterns
- [x] Social share preview renders correctly

---

## T27 — QA, performance and accessibility

**Goal:** Prove the site meets the quality bar.
**Skills to load:** playwright-cli · superpowers (debugging and verification only) · impeccable

**Requirements**
- Playwright run over **every route at 390 / 768 / 1440 px**, light and dark: screenshots, console errors, horizontal overflow, 44px tap targets, keyboard-only walkthrough of nav, filters, modals, forms, banner.
- Verify both pinned videos: scrub forward/back, StrictMode, client-navigation round-trips (`/` → `/collections` → `/`), reduced motion, video-error fallback.
- Performance: LCP < 2.5 s, CLS < 0.1 on mobile; fix regressions (image sizing, font loading, video preload).
- Accessibility: AA contrast in both modes, focus visibility, ARIA on dialogs/accordions/tabs, reduced motion; fix defects found.
- Confirm no third-party requests before consent and no stored personal data anywhere.
- Debug only with `superpowers` verification steps; do not let it override "one task, then stop".

**Done when**
- [x] All routes pass the Playwright checks at three widths in both themes
- [x] Lighthouse mobile: LCP < 2.5 s, CLS < 0.1; no critical a11y issues
- [x] `lint`, `typecheck` and `build` all pass with zero warnings of note

---

## T28 — README and launch checklist

**Goal:** A client-friendly handover.
**Skills to load:** andrej-karpathy-skills

**Requirements**
- `README.md`: install/run/build, project structure, **how to edit content** (`src/config/site.ts`, `src/data/*.ts`), how to add a design and its images (naming scheme `public/images/<collection>/<slug>/<category>-<n>.webp`), **where the videos go** (`reference/` raw, `public/videos/` encoded) and **how to re-encode them** (link `docs/VIDEO.md`, the two scripts, the I-frame verification), theme and token notes, motion budget summary, skills policy.
- **Launch checklist:** every `TODO(client)` to replace (WhatsApp number, phone, email, address, socials, Google review link, rating and count, designer bio, prices, lead times, policy details), replace sample reviews with genuine ones, legal review of policies, configure a privacy-compliant newsletter service, domain and `siteUrl`, run Lighthouse.
- Remove the temporary style guide and `/brand` preview routes.
- A script `npm run check:placeholders` that lists remaining `TODO(client)` values.

**Done when**
- [x] A new developer can run, edit content and re-encode videos from the README alone
- [x] `check:placeholders` works; temporary routes removed
- [x] Launch checklist covers every placeholder in the codebase

---

## T29 — Final QA and release sign-off

**Goal:** Last full pass before handover.
**Skills to load:** playwright-cli · superpowers (verification only)

**Requirements**
- Fresh clone, `npm ci`, `lint`, `typecheck`, `build`, start the production build, and re-run the T27 Playwright suite against it.
- Walk the full conversion path on mobile and desktop: Home → Collections → filter → detail → Explore Gallery → WhatsApp enquiry; Book a Fitting → WhatsApp; floating button; cookie banner reject/accept.
- Confirm `DESIGN.md` §7 for every task, all checkboxes in this file are ticked, and list any remaining `TODO(client)` items for the client.
- Produce a short release note: what shipped, known limitations (frontend-only, newsletter deferred, placeholder contacts/reviews), and next steps (backend/CMS, analytics with consent).

**Done when**
- [x] Production build passes the full suite at 390 / 768 / 1440 px in both themes
- [x] Conversion path works end to end; no console errors
- [x] Release note delivered with the outstanding `TODO(client)` list

---

**End of PRD. After T29, stop and report to the user.**
