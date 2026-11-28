# IMAGE-PROMPTS.md: Photorealistic photography manifest

**Project:** Akwelora Couture
**Purpose:** Every catalogue and feature image the site needs, as real photorealistic photography. **No placeholder SVGs may remain in production** (PRD task T24 wires these files in and fails if anything is missing).
**Total:** 103 images: 75 catalogue images (15 designs × 5 gallery categories), 11 home images, 6 process images, 2 about images, 8 journal images, 1 OG image.

> **The slugs and names below are the source of truth.** The starter prompt tells the agent to use exactly these design and journal slugs in `src/data/designs.ts` and `src/data/journal.ts`, so file paths match.

---

## How to use this file

1. **Paste order for every catalogue image:** `SHARED STYLE BLOCK` → the design's `GARMENT SPEC` (verbatim, unchanged, for all five of its images) → the row's `SHOT PROMPT`. Repeating the garment spec word for word is what keeps one design looking like the same garment across its five photos.
2. **Generate one design at a time**, all five shots in one session, with the same seed if your tool supports it. Use the front image as a reference image for the other four if the tool allows.
3. Paste the **negative prompt** into the negative field for every image (or append "Avoid: …").
4. Export to **WebP** at the target sizes below and save to the exact path in the table.
5. Everything is **faceless**: mannequins are headless dress forms, no models, no hands, no text anywhere.

### Aspect ratios and target sizes

| Image type | Generate at | Export (WebP) | Budget |
|---|---|---|---|
| `front`, `back`, `styling` (portrait) | 4:5, at least 1600×2000 | 1200×1500, quality ~80 | ≤ 220 KB |
| `fabric`, `embroidery` (macro) | 1:1, at least 1600×1600 | 1200×1200, quality ~80 | ≤ 160 KB |
| Feature images (landscape) | 16:9, at least 2400×1350 | 1920×1080, quality ~78 | ≤ 300 KB |
| Feature images (portrait tiles) | 4:5, at least 1600×2000 | 1200×1500, quality ~80 | ≤ 220 KB |
| `og/og-default.jpg` | 1.91:1 | 1200×630 JPG | ≤ 200 KB |

Optional batch conversion (needs `cwebp` installed):

```bash
for f in raw/*.png; do cwebp -q 80 -resize 1200 0 "$f" -o "public/images/$(basename "${f%.png}").webp"; done
```

### Naming scheme

`public/images/<collection>/<slug>/<category>-<n>.webp`

- Catalogue: `public/images/collections/<design-slug>/<category>-1.webp`, where category is one of `front`, `back`, `fabric`, `embroidery`, `styling`. (You can add `styling-2.webp` etc. later; the gallery data supports more than one per category.)
- Alt text is written by the agent at T24 from the garment spec and shot type.

---

## SHARED STYLE BLOCK (paste first, every catalogue image)

```
Photorealistic luxury fashion editorial photograph for a high-end couture house. Dramatic yet soft lighting: a large soft champagne-gold key light from the upper left, a subtle warm rim light behind, gentle ivory highlights on the fabric, deep obsidian-black shadows that keep detail. Colour mood: warm, rich and cinematic, with obsidian black, champagne gold and ivory dominating; deep oxblood appears only where the garment itself uses it. Background: a dark, softly graded obsidian studio backdrop with a faint floor reflection, nothing else. Lenses: 85mm f/2.8 for full-length garments (no wide-angle distortion), 100mm macro for fabric and embroidery details. Sharp focus on the garment, natural film grain kept very subtle, true-to-life fabric texture, believable weight and folds, accurate hand-stitched craftsmanship. Shown on a faceless, headless, neutral-toned tailor's dress form on a slim stand. No people, no faces, no hands, no models, no text, no letters, no logos, no watermarks, no brand labels, no clutter.
```

## NEGATIVE PROMPT (every image)

```
people, human faces, hands, fingers, models, mannequin heads with faces, bodies, skin, text, letters, numbers, typography, captions, signs, logos, monograms, watermarks, brand labels, price tags, cartoon, illustration, 3D render look, CGI, plastic fabric, glossy plastic sheen, distorted garment shape, asymmetrical errors, extra sleeves, extra buttons, warped seams, melted or smeared embroidery, nonsensical pattern, wide-angle distortion, fisheye, cropped garment, cut-off hem, harsh flash, blown-out highlights, crushed blacks, oversaturated colours, neon colours, lens flare, heavy bokeh orbs, motion blur, low resolution, blur, jpeg artefacts, clutter, busy background, extra mannequins, duplicate garments
```

---

# CATALOGUE: 15 designs

| # | Slug | Name | Category | Audience |
|---|---|---|---|---|
| 1 | `royal-ivory-agbada` | Royal Ivory Agbada | Agbada | Men |
| 2 | `obsidian-brocade-agbada` | Obsidian Brocade Agbada | Agbada | Men |
| 3 | `oxblood-velvet-agbada` | Oxblood Velvet Agbada | Agbada | Men |
| 4 | `classic-senator-set` | Classic Senator Set | Senator and Native Wear | Men |
| 5 | `aso-oke-iro-and-buba` | Aso-oke Iro and Buba | Senator and Native Wear | Women |
| 6 | `heritage-embroidered-kaftan` | Heritage Embroidered Kaftan | Senator and Native Wear | Unisex |
| 7 | `midnight-three-piece-suit` | Midnight Three-Piece Suit | Men's Suits | Men |
| 8 | `ivory-dinner-jacket-suit` | Ivory Dinner Jacket Suit | Men's Suits | Men |
| 9 | `gold-lace-evening-gown` | Gold Lace Evening Gown | Women's Dresses and Gowns | Women |
| 10 | `oxblood-velvet-gown` | Oxblood Velvet Gown | Women's Dresses and Gowns | Women |
| 11 | `champagne-silk-column-dress` | Champagne Silk Column Dress | Women's Dresses and Gowns | Women |
| 12 | `heritage-lace-bridal-gown` | Heritage Lace Bridal Gown | Bridal Wear | Women |
| 13 | `beaded-aso-oke-bridal-set` | Beaded Aso-oke Bridal Set | Bridal Wear | Women |
| 14 | `tuxedo-kaftan-fusion` | Tuxedo Kaftan Fusion | Occasion Wear | Men |
| 15 | `aso-ebi-wedding-guest-gown` | Aso-ebi Wedding Guest Gown | Occasion Wear | Women |

Occasions and fabrics for the data file are chosen by the agent from these specs and marked `TODO(client)`.

---

## 1. Royal Ivory Agbada: `royal-ivory-agbada`

**GARMENT SPEC:** `Luxury men's three-piece Nigerian agbada in ivory hand-woven aso-oke: a generously cut wide-sleeved ivory robe, a matching ivory kaftan top and tapered trousers, champagne-gold embroidery radiating from the neckline and chest panel in refined geometric and floral scrollwork, gold-edged sleeve borders and hem.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/royal-ivory-agbada/front-1.webp` | Full-length straight-on front view, 4:5 portrait, the whole agbada visible with margin above and below, sleeves relaxed and falling in wide natural folds, symmetrical and centred. |
| `public/images/collections/royal-ivory-agbada/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the clean back panel of the robe and the draped fall of the wide sleeves, embroidery edging visible at the hem. |
| `public/images/collections/royal-ivory-agbada/fabric-1.webp` | 1:1 macro close-up of the ivory hand-woven aso-oke, visible weft ridges and fine gold metallic thread stripes, soft light raking across the weave, shallow depth of field. |
| `public/images/collections/royal-ivory-agbada/embroidery-1.webp` | 1:1 macro close-up of the champagne-gold neckline embroidery, raised hand-stitched scrollwork with visible thread texture and soft shadows, ivory cloth behind. |
| `public/images/collections/royal-ivory-agbada/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the full agbada on the form beside a dark wooden table holding a folded matching ivory traditional cap, a coil of gold thread and a brass tape measure. |

## 2. Obsidian Brocade Agbada: `obsidian-brocade-agbada`

**GARMENT SPEC:** `Luxury men's three-piece agbada in black jacquard brocade with a subtle tonal damask pattern: a wide-sleeved robe, a matching black kaftan top and trousers, a champagne-gold embroidered neckline band and chest panel, fine gold piping along the sleeve edges and hem.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/obsidian-brocade-agbada/front-1.webp` | Full-length straight-on front view, 4:5 portrait, whole agbada visible with margin, tonal damask catching the key light, gold neckline band clearly readable against the black. |
| `public/images/collections/obsidian-brocade-agbada/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the plain tonal brocade back panel, the weight of the draped sleeves and the gold piping along the hem. |
| `public/images/collections/obsidian-brocade-agbada/fabric-1.webp` | 1:1 macro close-up of the black jacquard brocade, tonal damask motif lifting in the raking light, individual threads visible, shallow depth of field. |
| `public/images/collections/obsidian-brocade-agbada/embroidery-1.webp` | 1:1 macro close-up of the champagne-gold embroidered neckline band, tightly packed raised stitches with fine piping edge, dark brocade behind. |
| `public/images/collections/obsidian-brocade-agbada/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the agbada on the form beside black leather loafers and a folded black traditional cap on a dark wooden stool, a single gold button box nearby. |

## 3. Oxblood Velvet Agbada: `oxblood-velvet-agbada`

**GARMENT SPEC:** `Luxury men's agbada in deep oxblood silk velvet: a wide-sleeved robe with a soft liquid drape, a matching oxblood kaftan top, black tailored trousers, antique-gold hand embroidery on the neckline and cuffs.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/oxblood-velvet-agbada/front-1.webp` | Full-length straight-on front view, 4:5 portrait, the full velvet agbada with margin, light catching the nap to show depth of colour from near-black to rich oxblood. |
| `public/images/collections/oxblood-velvet-agbada/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the smooth back of the velvet robe and the soft fall of the wide sleeves, black trousers visible beneath. |
| `public/images/collections/oxblood-velvet-agbada/fabric-1.webp` | 1:1 macro close-up of deep oxblood silk velvet, soft nap catching warm light, subtle pile direction visible, shallow depth of field. |
| `public/images/collections/oxblood-velvet-agbada/embroidery-1.webp` | 1:1 macro close-up of antique-gold hand embroidery on the velvet neckline, raised metallic thread and tiny stitches sitting on the pile, soft shadow beneath. |
| `public/images/collections/oxblood-velvet-agbada/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the velvet agbada on the form with polished black shoes and a matching folded oxblood cap on a dark wooden table, a coil of antique-gold thread. |

## 4. Classic Senator Set: `classic-senator-set`

**GARMENT SPEC:** `Men's senator two-piece in charcoal-black fine wool-silk blend: a long clean-lined round-neck tunic with a discreet front placket, matching straight trousers, tonal embroidery along the neckline and a subtle champagne-gold thread accent.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/classic-senator-set/front-1.webp` | Full-length straight-on front view, 4:5 portrait, tunic and trousers fully visible, crisp placket and neckline, clean vertical lines. |
| `public/images/collections/classic-senator-set/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the smooth back of the tunic, the side vents and the trouser fall. |
| `public/images/collections/classic-senator-set/fabric-1.webp` | 1:1 macro close-up of fine charcoal-black wool-silk blend, soft twill texture and gentle sheen, shallow depth of field. |
| `public/images/collections/classic-senator-set/embroidery-1.webp` | 1:1 macro close-up of the tonal neckline embroidery with a single champagne-gold thread accent, restrained and precise stitching. |
| `public/images/collections/classic-senator-set/styling-1.webp` | 4:5 portrait three-quarter editorial angle, the senator set on the form in a dark atelier beside black loafers and a folded black traditional cap on a dark wooden stool. |

## 5. Aso-oke Iro and Buba: `aso-oke-iro-and-buba`

**GARMENT SPEC:** `Women's traditional iro and buba set in ivory-and-gold hand-woven aso-oke: a fitted buba blouse with structured sleeves, a wrapped iro wrapper skirt falling to the ankle, a matching folded gele headtie displayed on a small stand beside the form, champagne-gold metallic stripes woven into the cloth.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/aso-oke-iro-and-buba/front-1.webp` | Full-length straight-on front view, 4:5 portrait, buba and wrapped iro fully visible, the folded gele on its stand beside the form, symmetrical composition. |
| `public/images/collections/aso-oke-iro-and-buba/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the back of the buba and the wrap and knot of the iro, the gele stand visible at the side. |
| `public/images/collections/aso-oke-iro-and-buba/fabric-1.webp` | 1:1 macro close-up of ivory-and-gold hand-woven aso-oke, strips of woven gold metallic stripes between ivory bands, visible weave, raking light. |
| `public/images/collections/aso-oke-iro-and-buba/embroidery-1.webp` | 1:1 macro close-up of the buba's neckline and sleeve-edge finishing, fine champagne-gold hand stitching and woven border detail. |
| `public/images/collections/aso-oke-iro-and-buba/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the full set on the form with the folded gele on its stand, a small gold clutch and strappy heels on a dark wooden table. |

## 6. Heritage Embroidered Kaftan: `heritage-embroidered-kaftan`

**GARMENT SPEC:** `Unisex long kaftan in champagne-beige fine silk: a relaxed straight silhouette, a deep round neckline with dense champagne-gold embroidery trailing down the front panel, embroidered cuffs, matching tailored straight trousers.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/heritage-embroidered-kaftan/front-1.webp` | Full-length straight-on front view, 4:5 portrait, kaftan and trousers fully visible, embroidery trail running down the front panel, calm vertical drape. |
| `public/images/collections/heritage-embroidered-kaftan/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the plain back of the kaftan, the side slits and the hem. |
| `public/images/collections/heritage-embroidered-kaftan/fabric-1.webp` | 1:1 macro close-up of champagne-beige fine silk, soft sheen and delicate weave, gentle folds catching warm light. |
| `public/images/collections/heritage-embroidered-kaftan/embroidery-1.webp` | 1:1 macro close-up of the dense champagne-gold neckline embroidery trailing downward, raised stitches in elegant scrollwork. |
| `public/images/collections/heritage-embroidered-kaftan/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the kaftan on the form beside neutral leather slip-on shoes and a folded length of matching silk on a dark wooden stool. |

## 7. Midnight Three-Piece Suit: `midnight-three-piece-suit`

**GARMENT SPEC:** `Men's tailored three-piece suit in midnight-black fine wool: a single-breasted two-button jacket with peak lapels, a matching waistcoat and flat-front trousers, an ivory dress shirt, a deep oxblood silk pocket square, subtle gold-toned buttons.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/midnight-three-piece-suit/front-1.webp` | Full-length straight-on front view, 4:5 portrait, jacket buttoned, waistcoat and shirt visible, razor-sharp lapels and crease, symmetrical. |
| `public/images/collections/midnight-three-piece-suit/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the clean back of the jacket with its centre vent and the trousers' fall. |
| `public/images/collections/midnight-three-piece-suit/fabric-1.webp` | 1:1 macro close-up of midnight-black fine wool, tight twill weave, soft sheen at the folds, shallow depth of field. |
| `public/images/collections/midnight-three-piece-suit/embroidery-1.webp` | 1:1 macro close-up of the finishing details: the peak lapel with hand pick-stitching, a gold-toned button and the oxblood silk pocket square. |
| `public/images/collections/midnight-three-piece-suit/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the suit on the form beside polished black oxford shoes and a folded silk tie on a dark wooden table. |

## 8. Ivory Dinner Jacket Suit: `ivory-dinner-jacket-suit`

**GARMENT SPEC:** `Men's ivory dinner jacket suit: a shawl-lapel jacket in ivory textured silk-wool with covered buttons, black tapered trousers with a satin side stripe, a white dress shirt, a black silk bow tie.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/ivory-dinner-jacket-suit/front-1.webp` | Full-length straight-on front view, 4:5 portrait, jacket, shirt, bow tie and trousers fully visible, shawl lapel gleaming softly against the dark backdrop. |
| `public/images/collections/ivory-dinner-jacket-suit/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the clean ivory back with its vent and the black trousers beneath. |
| `public/images/collections/ivory-dinner-jacket-suit/fabric-1.webp` | 1:1 macro close-up of ivory textured silk-wool, fine slubbed weave and soft sheen, raking warm light. |
| `public/images/collections/ivory-dinner-jacket-suit/embroidery-1.webp` | 1:1 macro close-up of the shawl lapel in ivory silk facing with its covered button and the satin side stripe of the trousers, precise finishing. |
| `public/images/collections/ivory-dinner-jacket-suit/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the suit on the form beside black patent shoes and a pair of gold cufflinks on a dark wooden table. |

## 9. Gold Lace Evening Gown: `gold-lace-evening-gown`

**GARMENT SPEC:** `Women's evening gown in champagne-gold French lace over silk: a fitted bodice with a sweetheart neckline, long sleeves of sheer lace, a mermaid silhouette flaring below the knee, a sweeping floor-length hem.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/gold-lace-evening-gown/front-1.webp` | Full-length straight-on front view, 4:5 portrait, the entire gown with the flare and hem visible, lace pattern clearly legible. |
| `public/images/collections/gold-lace-evening-gown/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the back of the gown, the fitted lace back panel and the sweeping hem. |
| `public/images/collections/gold-lace-evening-gown/fabric-1.webp` | 1:1 macro close-up of champagne-gold French lace over silk, delicate scalloped edge and floral cord detail, soft warm light. |
| `public/images/collections/gold-lace-evening-gown/embroidery-1.webp` | 1:1 macro close-up of the lace appliqué and tiny beadwork along the sweetheart neckline, fine hand-sewn detail. |
| `public/images/collections/gold-lace-evening-gown/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the gown on the form beside a small gold clutch and gold heels on a dark wooden table. |

## 10. Oxblood Velvet Gown: `oxblood-velvet-gown`

**GARMENT SPEC:** `Women's evening gown in deep oxblood silk velvet: a sculpted off-the-shoulder neckline, a fitted bodice, a fitted column skirt with soft floor-length drape and a short sweep train, antique-gold beaded trim along the neckline.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/oxblood-velvet-gown/front-1.webp` | Full-length straight-on front view, 4:5 portrait, the entire gown with the train visible, velvet nap catching the warm key light. |
| `public/images/collections/oxblood-velvet-gown/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the back of the gown, a clean seam and the short sweep train. |
| `public/images/collections/oxblood-velvet-gown/fabric-1.webp` | 1:1 macro close-up of deep oxblood silk velvet, soft pile, rich colour depth from near-black to deep red. |
| `public/images/collections/oxblood-velvet-gown/embroidery-1.webp` | 1:1 macro close-up of the antique-gold beaded trim along the off-the-shoulder neckline, tiny beads and metallic thread sitting on the velvet. |
| `public/images/collections/oxblood-velvet-gown/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the gown on the form beside black satin heels and a small gold clutch on a dark wooden table. |

## 11. Champagne Silk Column Dress: `champagne-silk-column-dress`

**GARMENT SPEC:** `Women's champagne silk satin column dress: an asymmetric one-shoulder neckline with a sculpted shoulder, a bias-cut drape to the floor, a delicate gold-thread embroidered band at the shoulder and waist.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/champagne-silk-column-dress/front-1.webp` | Full-length straight-on front view, 4:5 portrait, the entire dress visible with the one-shoulder line and the bias drape, liquid silk highlights. |
| `public/images/collections/champagne-silk-column-dress/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the back drape, a clean seam and the floor-length hem. |
| `public/images/collections/champagne-silk-column-dress/fabric-1.webp` | 1:1 macro close-up of champagne silk satin, liquid folds and soft sheen, warm light rolling across the surface. |
| `public/images/collections/champagne-silk-column-dress/embroidery-1.webp` | 1:1 macro close-up of the gold-thread embroidered band at the shoulder, fine raised stitches in a delicate repeating pattern. |
| `public/images/collections/champagne-silk-column-dress/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the dress on the form beside gold strappy heels and a folded length of champagne silk on a dark wooden table. |

## 12. Heritage Lace Bridal Gown: `heritage-lace-bridal-gown`

**GARMENT SPEC:** `Ivory bridal gown in fine silk and sheer French lace: a fitted structured bodice, a sweetheart neckline, lace sleeves, a long full silk skirt with a short train, champagne-gold hand embroidery flowing across the bodice and skirt, tiny gold beads.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/heritage-lace-bridal-gown/front-1.webp` | Full-length straight-on front view, 4:5 portrait, the entire gown from neckline to floor, embroidery pattern readable across the bodice and skirt. |
| `public/images/collections/heritage-lace-bridal-gown/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the lace back, covered buttons running down the spine and the short train. |
| `public/images/collections/heritage-lace-bridal-gown/fabric-1.webp` | 1:1 macro close-up of fine ivory silk beside sheer French lace with a scalloped edge, soft folds, warm light. |
| `public/images/collections/heritage-lace-bridal-gown/embroidery-1.webp` | 1:1 macro close-up of champagne-gold embroidery flowing through the lace on the bodice, raised metallic thread with tiny gold beads. |
| `public/images/collections/heritage-lace-bridal-gown/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the gown on the form beside ivory satin shoes and a small gold-edged ring box on a dark wooden table. |

## 13. Beaded Aso-oke Bridal Set: `beaded-aso-oke-bridal-set`

**GARMENT SPEC:** `Women's traditional bridal set in gold-and-ivory aso-oke: a fitted beaded buba blouse, a wrapped iro skirt, a matching sash, a matching folded gele displayed on a small stand beside the form, coral-bead trim at the neckline and cuffs, champagne-gold embroidery.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/beaded-aso-oke-bridal-set/front-1.webp` | Full-length straight-on front view, 4:5 portrait, buba, wrapped iro, sash and the gele on its stand all visible, symmetrical composition. |
| `public/images/collections/beaded-aso-oke-bridal-set/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the back of the buba, the iro wrap and the sash tied at the waist. |
| `public/images/collections/beaded-aso-oke-bridal-set/fabric-1.webp` | 1:1 macro close-up of gold-and-ivory hand-woven aso-oke, woven metallic stripes and fine weave texture, raking warm light. |
| `public/images/collections/beaded-aso-oke-bridal-set/embroidery-1.webp` | 1:1 macro close-up of coral-bead trim and champagne-gold embroidery along the buba neckline, each bead hand-sewn. |
| `public/images/collections/beaded-aso-oke-bridal-set/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the full set on the form with the gele on its stand, a strand of coral beads and gold sandals on a dark wooden table. |

## 14. Tuxedo Kaftan Fusion: `tuxedo-kaftan-fusion`

**GARMENT SPEC:** `Men's contemporary fusion outfit: a black velvet shawl-collar tuxedo-style jacket with a champagne-gold embroidered lapel, worn over a long kaftan-length tunic in black silk, black tailored trousers.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/tuxedo-kaftan-fusion/front-1.webp` | Full-length straight-on front view, 4:5 portrait, jacket open over the long tunic, the gold lapel embroidery clearly visible, symmetrical composition. |
| `public/images/collections/tuxedo-kaftan-fusion/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the back of the velvet jacket and the long tunic falling beneath it. |
| `public/images/collections/tuxedo-kaftan-fusion/fabric-1.webp` | 1:1 macro close-up where black velvet meets black silk, contrasting pile and sheen, warm light skimming across both. |
| `public/images/collections/tuxedo-kaftan-fusion/embroidery-1.webp` | 1:1 macro close-up of the champagne-gold embroidered shawl lapel, raised stitched scrollwork on black velvet. |
| `public/images/collections/tuxedo-kaftan-fusion/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the outfit on the form beside black patent loafers and gold cufflinks on a dark wooden table. |

## 15. Aso-ebi Wedding Guest Gown: `aso-ebi-wedding-guest-gown`

**GARMENT SPEC:** `Women's wedding-guest gown in bronze-gold silk with sheer corded lace panels: a fitted bodice, statement puffed sleeves, a structured A-line skirt to the floor, a gold-embroidered waistband.`

| File path | Shot prompt |
|---|---|
| `public/images/collections/aso-ebi-wedding-guest-gown/front-1.webp` | Full-length straight-on front view, 4:5 portrait, the entire gown with sleeves and A-line skirt, corded lace panels clearly visible. |
| `public/images/collections/aso-ebi-wedding-guest-gown/back-1.webp` | Full-length straight-on back view, 4:5 portrait, showing the back bodice, the sleeve volume and the skirt's fall. |
| `public/images/collections/aso-ebi-wedding-guest-gown/fabric-1.webp` | 1:1 macro close-up of bronze-gold silk beside sheer corded lace, soft sheen and raised cord detail, warm light. |
| `public/images/collections/aso-ebi-wedding-guest-gown/embroidery-1.webp` | 1:1 macro close-up of the gold-embroidered waistband, fine raised stitches and beadwork on bronze silk. |
| `public/images/collections/aso-ebi-wedding-guest-gown/styling-1.webp` | 4:5 portrait three-quarter editorial angle in a dark atelier, the gown on the form beside gold heels and a small beaded clutch on a dark wooden table. |

---

# FEATURE IMAGES (home, process, about, journal, OG)

Use this **FEATURE STYLE BLOCK** instead of the shared style block for the images below:

```
Photorealistic luxury fashion atelier photograph, editorial and cinematic. Soft champagne-gold key light, warm rim light, ivory highlights, deep obsidian-black shadows. Warm, rich, dark and elegant mood. Real materials: hand-woven aso-oke, brocade, French lace, silk, velvet, gold thread, brass tools, dark polished wood. 35mm to 85mm lens feel, sharp subject focus, shallow depth of field, very subtle film grain. No people, no faces, no hands, no text, no letters, no logos, no watermarks, no brand labels, no clutter. Use the same negative prompt as the catalogue.
```

## Home

| File path | Aspect | Prompt |
|---|---|---|
| `public/images/home/brand-statement.webp` | 16:9 | Wide view of a dark, warm couture atelier: a long dark wooden cutting table, bolts of ivory, black and gold fabric on shelves in soft shadow, one finished ivory-and-gold garment on a dress form in the middle distance, calm and spacious. |
| `public/images/home/services-traditional.webp` | 4:5 | A folded ivory aso-oke agbada with gold embroidery resting on a dark wooden table, a matching folded cap beside it, close three-quarter view. |
| `public/images/home/services-western.webp` | 4:5 | A midnight-black tailored jacket on a dress form, close crop on the lapel and buttons, an ivory shirt and an oxblood pocket square, dark atelier. |
| `public/images/home/services-gowns-bridal.webp` | 4:5 | The lower skirt and train of an ivory lace-and-silk gown with champagne-gold embroidery, soft folds on a dark floor, warm light. |
| `public/images/home/services-occasion.webp` | 4:5 | A bronze-gold silk gown bodice with corded lace on a dress form, a gold waistband, dark atelier, three-quarter crop. |
| `public/images/home/category-agbada.webp` | 4:5 | Crop of a wide-sleeved ivory agbada with gold neckline embroidery on a dress form, dark backdrop. |
| `public/images/home/category-senator-native.webp` | 4:5 | A charcoal-black senator tunic neckline with a subtle gold thread accent, folded kaftan silk beside it, dark backdrop. |
| `public/images/home/category-mens-suits.webp` | 4:5 | A midnight-black three-piece suit jacket and waistcoat on a dress form, peak lapel in focus, dark backdrop. |
| `public/images/home/category-womens-dresses-gowns.webp` | 4:5 | A champagne silk column dress with bias drape on a dress form, dark backdrop, liquid highlights. |
| `public/images/home/category-bridal.webp` | 4:5 | The embroidered bodice of an ivory bridal gown with lace sleeves on a dress form, dark backdrop. |
| `public/images/home/category-occasion-wear.webp` | 4:5 | A black velvet tuxedo-style jacket with a gold-embroidered shawl lapel on a dress form, dark backdrop. |

## Process (faceless, no hands: show the work through objects)

| File path | Aspect | Prompt |
|---|---|---|
| `public/images/process/step-consultation.webp` | 4:5 | A dark wooden desk with an open leather sketchbook showing blank cream pages, a gold pencil, small fabric swatches fanned out, warm lamp light. |
| `public/images/process/step-design-fabric.webp` | 4:5 | A rail of fabric bolts in ivory, black, bronze and oxblood with swatches on a dark table, soft warm light, rich textures. |
| `public/images/process/step-measurements.webp` | 4:5 | A brass-tipped measuring tape coiled on a dark wooden table beside tailor's chalk and pins on charcoal wool. |
| `public/images/process/step-fitting.webp` | 4:5 | A half-finished jacket pinned and basted on a dress form with white tailor's chalk lines, dark atelier. |
| `public/images/process/step-finishing.webp` | 4:5 | A needle threaded with gold thread resting in ivory fabric, a half-stitched embroidery motif, macro, no hands. |
| `public/images/process/step-delivery.webp` | 4:5 | A black garment box with a gold ribbon on a dark wooden table beside tissue paper and a folded ivory garment, no text on the box. |

## About

| File path | Aspect | Prompt |
|---|---|---|
| `public/images/about/atelier-hero.webp` | 16:9 | Wide view of a quiet tailoring studio at dusk: a large cutting table, mannequins in the background, shelves of folded fabric, warm gold light from a window, faceless and empty of people. |
| `public/images/about/atelier-detail.webp` | 4:5 | A designer's desk in a dark atelier: scissors, thread spools in gold and ivory, a sketchbook, pattern paper and a thimble, warm light, no people. |

## Journal (matches journal slugs used in the data file)

| File path | Aspect | Prompt |
|---|---|---|
| `public/images/journal/the-craft-of-aso-oke/cover-1.webp` | 16:9 | Hand-woven aso-oke strips in ivory, gold and black laid in graceful overlapping folds on a dark table, warm raking light. |
| `public/images/journal/the-craft-of-aso-oke/inline-1.webp` | 4:5 | A macro of aso-oke weave with golden weft threads, shallow depth of field. |
| `public/images/journal/choosing-fabric-for-your-agbada/cover-1.webp` | 16:9 | A row of agbada fabrics (ivory aso-oke, black brocade, oxblood velvet) draped side by side on a dark table, soft warm light. |
| `public/images/journal/choosing-fabric-for-your-agbada/inline-1.webp` | 4:5 | Hands-free close-up of oxblood velvet beside black brocade on a dark wooden surface, texture contrast. |
| `public/images/journal/bridal-lace-and-gold-thread/cover-1.webp` | 16:9 | Ivory French lace spread across dark silk with a spool of gold thread and a needle resting on it, warm light. |
| `public/images/journal/bridal-lace-and-gold-thread/inline-1.webp` | 4:5 | Macro of lace with gold embroidery tracing its pattern, shallow depth of field. |
| `public/images/journal/dressing-for-a-lagos-wedding/cover-1.webp` | 16:9 | A bronze-gold gown and a black velvet jacket on two dress forms side by side in a dark atelier, warm light. |
| `public/images/journal/dressing-for-a-lagos-wedding/inline-1.webp` | 4:5 | A gold clutch, coral-bead strand and polished black loafers arranged on a dark wooden table, warm light. |

## Open Graph

| File path | Aspect | Prompt |
|---|---|---|
| `public/images/og/og-default.jpg` | 1.91:1 | A single ivory agbada embroidered in champagne gold on a dress form, centred in a dark atelier with generous dark space on both sides for text overlay added later by code; no text in the image. |

---

## Notes

- The hero and showcase posters (`hero-poster.jpg`, `hero-poster-end.jpg`, `section-poster.jpg`, `section-poster-end.jpg`) are **not** generated here; they come from the first and last frames of the two videos at PRD task T5.
- If a result shows a face, hands, text or a brand mark, regenerate. Never keep an image with any of them.
- For a consistent set, keep the dress form, backdrop and light direction identical across all catalogue shots. If the tool drifts, add "same dress form, same backdrop, same lighting as the reference image" and use the design's `front-1` as the reference.
- Replace any generated imagery with real client photography when it exists. Keep file names and paths the same so no code changes are needed.
