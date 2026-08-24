# Ceramic Editorial Imagery Design

## Goal

Replace the existing non-product homepage and About imagery with cohesive, generated editorial photography that makes the site feel like a refined pottery-tool shop. Rework payment badges so they read as a quiet, consistent proof point rather than a row of mismatched logos.

## Art Direction

Use a warm, tactile studio style: natural morning light, creamy plaster surfaces, muted charcoal shadows, terracotta clay, honey-toned wood, and restrained sage accents. Photography is documentary-inspired but polished; it must show pottery making, tools, clay, and studio material without a visible brand, label, text, rating, testimonial, or identifiable real product.

## Image Set

### Homepage Hero — `hero-main.jpg`

- 16:9 landscape at 2560×1440.
- A ceramicist’s hands shaping a vessel on a spinning pottery wheel, with subtle motion in wet clay and a few unbranded hand tools on a warm wood workbench.
- The upper and central third remains visually calm and dark enough for the existing centered cream heading and terracotta highlight.
- No face, logo, writing, packaging, watermark, text overlay, or invented product label.

### Homepage Story — `hero-story.jpg`

- 4:3 landscape at 1600×1200.
- A close editorial still life of wooden ribs, trimming loops, cutting wire, and soft clay on a sunlit studio table.
- Detail is focused on the right half; the left half is simpler to sit beside narrative copy.
- No branded goods, labels, text, watermark, or people.

### About Detail One — `about-1.jpg`

- 4:3 landscape at 1600×1200.
- A close crop of hands centering clay on a wheel, warm side light, calm neutral background, no visible identity.
- No logo, text, watermark, or identifiable product branding.

### About Detail Two — `about-2.jpg`

- 4:3 landscape at 1600×1200.
- A top-down arrangement of unbranded clay tools, a wooden rib, trimming loops, a cutting wire, and small pieces of raw clay on an ivory work surface.
- Clean peripheral negative space so the image remains legible when cropped.
- No logo, text, watermark, or packaging.

## Payment Badge System

- Preserve the supported methods: Visa, Mastercard, American Express, PayPal, Apple Pay, Google Pay, and Discover.
- Use a shared 52×32 rounded white surface with a 1px warm-sand border and small visual gaps.
- Use compact vector wordmarks/monograms with each method’s recognizable brand color; avoid invented decorative icons and mismatched card fills.
- Keep `role="img"` and a specific `aria-label` for every badge.
- Display the same badge component in the newsletter and footer with responsive wrapping.

## Acceptance Criteria

- All four generated assets are local under `public/images/hero/` and match the existing paths.
- Hero text has strong contrast at desktop and mobile widths without adding a heavy extra overlay.
- About imagery has consistent color temperature and does not crop critical content.
- Payment badges share one visual grid, preserve labels for assistive technology, and do not use text-only payment names outside the SVG marks.
- `npx next build` completes without warnings.
