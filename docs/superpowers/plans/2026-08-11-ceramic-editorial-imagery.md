# Ceramic Editorial Imagery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace every non-product promotional image with cohesive ceramic-studio imagery and make payment badges visually consistent and accessible.

**Architecture:** Generate four project-bound photographic assets with the built-in image tool, inspect them, and place them at the existing `public/images/hero/` paths so no route or component API changes are needed. Replace the hand-drawn mixed card artwork in `PaymentIcons.tsx` with one shared badge primitive and compact SVG wordmarks. Validate the landing page and About route at desktop and mobile widths.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS v4, Framer Motion, built-in image generation, SVG.

---

### Task 1: Create and inspect the four editorial photo assets

**Files:**
- Modify: `public/images/hero/hero-main.jpg`
- Modify: `public/images/hero/hero-story.jpg`
- Modify: `public/images/hero/about-1.jpg`
- Modify: `public/images/hero/about-2.jpg`
- Test: `public/images/hero/*`

- [ ] **Step 1: Generate the hero image**

Generate a 16:9 photographic pottery-wheel scene with hands shaping clay, unbranded wooden tools, warm early daylight, and quiet dark negative space in the upper-center composition for existing white hero text. Reject any result containing a face, written text, logo, watermark, or packaging.

- [ ] **Step 2: Generate the story and About images**

Generate three independent 4:3 editorial photographs: a quiet studio tabletop still life; hands centering clay; and a top-down unbranded tool arrangement. Keep all scenes logo-free, text-free, and free of recognizable product labels.

- [ ] **Step 3: Inspect and place final files**

Use image inspection to verify crop safety, subject fidelity, and consistent color temperature. Copy the selected files to the four existing `public/images/hero/` paths so the current hero and About components load them without code changes.

### Task 2: Rebuild payment badges

**Files:**
- Modify: `components/payment/PaymentIcons.tsx`
- Test: desktop and mobile landing-page renders

- [ ] **Step 1: Define the failing visual requirement**

Use the current landing-page render to document that payment logos use inconsistent fills, type treatments, and visual weight.

- [ ] **Step 2: Implement a shared SVG badge surface**

Create a reusable internal `PaymentBadge` wrapper with a 52×32 white rounded rectangle, a warm-sand one-pixel stroke, and `role="img"` with a specific `aria-label`. Render Visa, Mastercard, American Express, PayPal, Apple Pay, Google Pay, and Discover inside that same system using compact vector marks and recognizable colors.

- [ ] **Step 3: Verify responsive rendering**

Load the homepage at 1440px and 390px widths. Confirm badges wrap without clipping, retain their labels in the accessibility tree, and do not visually overpower the newsletter or footer.

### Task 3: Production verification

**Files:**
- Verify: `app/page.tsx`
- Verify: `app/about/page.tsx`
- Verify: `components/payment/PaymentIcons.tsx`

- [ ] **Step 1: Build**

Run: `npx next build`

Expected: exit code 0, all pages pre-rendered, no warnings.

- [ ] **Step 2: Browser smoke test**

Run the production server and inspect `/` and `/about` at 1440px and 390px widths. Confirm the headline remains readable over the new hero photo, About images have no broken paths, payment badges render as SVG, and browser console has no application errors.
