# VIDEO.md — Scroll-Scrubbed Video Pipeline

Akwelora Couture uses **two scroll-scrubbed videos** only:
1. **Hero** (`public/videos/hero.mp4` + `hero-mobile.mp4`) — thread to embroidered agbada.
2. **Showcase** (`public/videos/section.mp4` + `section-mobile.mp4`) — bridal gown embroidery stitching itself.

Both raw clips must be sourced at **1080p (1920×1080)**, ~6 seconds, muted, and placed in `reference/hero-raw.mp4` and `reference/section-raw.mp4`.

---

## Size Budgets

| Target | Width | Max File Size |
|---|---|---|
| Desktop (`hero.mp4`, `section.mp4`) | `1600px` | **≤ 12 MB** |
| Mobile (`hero-mobile.mp4`, `section-mobile.mp4`) | `1080px` | **≤ 5 MB** |

---

## Regenerating Videos & Posters

Requires `ffmpeg` and `ffprobe` (and Git Bash / WSL / macOS / Linux for `.sh`):

```bash
bash scripts/encode-hero.sh reference/hero-raw.mp4
bash scripts/encode-section.sh reference/section-raw.mp4
```

This generates:
- `public/videos/hero.mp4`, `public/videos/hero-mobile.mp4`
- `public/videos/section.mp4`, `public/videos/section-mobile.mp4`
- `public/images/hero-poster.jpg`, `public/images/hero-poster-end.jpg`
- `public/images/section-poster.jpg`, `public/images/section-poster-end.jpg`

---

## Mandatory 100% Intra-Frame Verification

Every frame must be an `I` frame (`0` P-frames, `0` B-frames) so backward scroll scrubbing is instantaneous without decoding lag:

```bash
ffprobe -v error -select_streams v:0 -show_entries frame=pict_type -of csv=p=0 public/videos/hero.mp4 | sort | uniq -c
```

Expected output contains **only** `I` (e.g., `180 I`).

---

## If a New Raw Clip Exceeds Budget

- Raise `-crf` slightly (e.g., `26` → `28` → `30` for desktop, `28` → `30` → `32` for mobile). Both scripts automatically step `-crf` upward until the file fits within budget.
- **Never remove the keyframe flags** (`-g 1 -keyint_min 1 -sc_threshold 0 -bf 0 -x264-params keyint=1:min-keyint=1:scenecut=0`).
