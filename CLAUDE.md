# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

A single-page online wedding invitation ("thiệp cưới online") for Trần Ngọc Anh & Nguyễn Quang Huy, wedding date 29.11.2025. Deployed as a static site via GitHub Pages at `wemarried.trannguyenhan.id.vn` (see `CNAME`). There is no build step, package manager, or framework — it's plain HTML/CSS/JS served directly.

Design priorities from the README, in order: 1) the site must look beautiful, 2) the envelope-opening interaction comes before any content is shown, 3) images are swapped in by the couple via click/paste.

## Running locally

No build/test/lint tooling exists. To preview, just serve the directory statically, e.g.:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Architecture

- `index.html` — the entire page, structured as sequential `<section>`s: envelope cover → hero → countdown → couple photos → love quote → invitation text → family info (nhà trai/nhà gái) → photo gallery/album → footer → an image modal (shared lightbox) at the end of `<body>`.
- `css/style.css` — all styling, including the envelope animation, flower/confetti particle effects, countdown boxes, gallery/album stack, and the modal.
- `js/script.js` — all behavior, single file, no modules/bundler:
  - Envelope click → adds `.opened`/`.hidden` classes, triggers a flower/confetti particle burst (`triggerFlowerEffect`), then reveals `#main-content`.
  - Countdown timer (`updateCountdown`) targets a hardcoded wedding date string `'2025-11-29T00:00:00'` — update this alongside any date changes in `index.html`'s meta tags and visible text.
  - Album cover (`#albumCover`) toggles visibility of `#galleryGrid`; any image with class `clickable-image` and a `data-src` opens the shared `#imageModal` lightbox.
  - `IntersectionObserver` drives scroll-triggered fade-ins for `.family-card`, `.gallery-item`, `.invitation-section`.
  - A legacy "paste your own photo" handler exists for elements with class `.image-placeholder` (not currently used by any element in `index.html`, but keep working if reintroduced).

## Content consistency

The couple's names, wedding date, and family details appear in multiple places that must be kept in sync when edited:
- `index.html`: `<title>`, all Open Graph/Twitter meta tags, and the visible envelope/hero/family sections.
- `js/script.js`: the hardcoded countdown target date.
- `create_og_image.py`: couple names/date baked into the generated `images/og-image.jpg`.
- `README.md`: source-of-truth summary of names, parents, addresses, and date.

## Image pipeline (one-off Python scripts, not part of any build)

- `optimize_images.py` — resizes/compresses every `images/*.jpg` into `images/optimized/` (hero image `DSC07940` gets 1200x800 q90, everything else 800x800 q85). Requires `Pillow`/`pillow-heif` (auto-installs via pip if missing). After running, HTML must be manually updated to point at `images/optimized/...` if you want the optimized versions actually served.
- `create_og_image.py` — generates `images/og-image.jpg` (1200x630 social-share preview) by compositing the hero photo (`images/DSC07940.jpg`) with a dark gradient overlay and the couple's names/date as text. Requires `Pillow`. Re-run this if the hero photo or couple names/date change.

Run either with `python3 <script>.py` from the repo root (paths inside are relative to CWD).
