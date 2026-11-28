# IMAGES-README.md

Sorted from `Akwelora_Couture_-_Collection_1` to `_7` (125 images). Unzip this archive **into the project root**: it merges into `public/images/`, `docs/` and adds `_image-review/`.

## Status: complete. All 103 planned images are in place.

| Folder | Contents |
|---|---|
| `public/images/collections/<slug>/<category>-1.webp` | 75 catalogue images: all 15 designs x front, back, fabric, embroidery, styling |
| `public/images/home/`, `process/`, `about/`, `journal/`, `og/` | 28 feature images |
| `_image-review/` | 22 spare images (alternates, off-spec shots, wrong shot type). **Not for the site.** Add `_image-review/` to `.gitignore`. |
| `docs/IMAGE-MANIFEST.json` | Machine-readable list of every file per design (no missing images, no unpublished designs) |
| `docs/proof/` | Proof sheets showing every design row by row |

All images were checked by eye. None shows a face, hands, text or a logo.

## Differences from IMAGE-PROMPTS.md (these override it)

- **Aspect ratio is 3:4, not 4:5.** Portrait images are 864x1152 (one is 896x1200, also 3:4). Use `aspect-[3/4]` for cards, galleries and the lightbox. Macros are 1:1 (1024x1024). Landscape images are 1344x756 (16:9).
- **Resolution is below the 1200x1500 target.** Images are kept at native size (no upscaling). Avoid full-bleed use of portrait images on large screens.
- `og/og-default.jpg` is a centre crop of a 16:9 image, resized to 1200x630.
- Some portrait-tile images (for example `home/category-*`) are square. Use `object-cover` with a fixed aspect box.

## Approximate matches (usable, but replace if you can)

These fabric slots hold a close-up of the garment rather than a pure weave macro:

- `royal-ivory-agbada/fabric-1` and `obsidian-brocade-agbada/fabric-1`: neckline close-ups.
- `midnight-three-piece-suit/fabric-1`: lapel and waistcoat detail.
- `classic-senator-set/fabric-1`: collar and shoulder detail.
- `oxblood-velvet-agbada/fabric-1`: velvet close-up whose embroidery is tone-on-tone red, not the antique gold of the full garment.

## Parked in `_image-review/`

Filenames start with the design slug and say why: `OFF-SPEC-*` means the garment differs from the design; `alt-*` means the same design with a different angle or crop; `not-a-fabric-macro-*` means the shot type was wrong for its slot. To prefer an alternate over the chosen image, copy it over the path in `public/images/` (keep the file name).
