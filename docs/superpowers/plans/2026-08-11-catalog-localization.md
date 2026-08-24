# Catalog Localization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every catalog and hero image local, bring Wheel Accessories to eight valid products, and remove unsupported business claims before deployment validation.

**Architecture:** A deterministic Node script will fetch the four Unsplash hero assets plus every remaining external product asset, write them beneath `public/images`, and rewrite the static product JSON embedded in `lib/data/products.ts`. A second catalog update replaces the one miscategorized mold with five source-backed accessories from the Shopify source APIs. The user-provided restriction against invented company details takes precedence over the request to replace missing company information, so `config/site.ts` placeholders remain intact.

**Tech Stack:** Next.js 16 App Router, TypeScript, Node.js `fetch`, Tailwind CSS v4, Node audit scripts.

---

### Task 1: Add deterministic asset localization and audit coverage

**Files:**
- Create: `scripts/localize-catalog.mjs`
- Modify: `scripts/audit.mjs`
- Test: `scripts/audit.mjs`

- [ ] **Step 1: Run the existing audit to record the pre-change catalog state**

Run: `node scripts/audit.mjs`

Expected: `wheel-accessories` is reported as `4`; product data still contains twenty `cdn.shopify.com` image URLs.

- [ ] **Step 2: Add the localizer with fixed source records and content validation**

Implement `scripts/localize-catalog.mjs` to fetch the four URLs declared in `lib/data/heroImages.ts`, create these files: `public/images/hero/hero-main.jpg`, `public/images/hero/hero-story.jpg`, `public/images/hero/about-1.jpg`, and `public/images/hero/about-2.jpg`, then rewrite only external product image URLs to deterministic `/images/products/<hash>.<extension>` paths after a successful non-empty download.

- [ ] **Step 3: Extend the audit with local-file and remote-URL checks**

Implement checks in `scripts/audit.mjs` that report missing local product files, report remaining `http` image URLs, and set `process.exitCode = 1` when either list is non-empty.

- [ ] **Step 4: Run the audit to verify that it fails before localization**

Run: `node scripts/audit.mjs`

Expected: non-zero exit code because twenty remote image paths remain; output names the remote-image failure.

### Task 2: Localize images and remove the remote-image configuration

**Files:**
- Modify: `public/images/hero/*`
- Modify: `public/images/products/*`
- Modify: `lib/data/products.ts`
- Modify: `next.config.ts`
- Test: `scripts/audit.mjs`

- [ ] **Step 1: Run the localizer**

Run: `node scripts/localize-catalog.mjs`

Expected: four hero files and each external product image are downloaded; all image paths in the static product data start with `/images/products/`.

- [ ] **Step 2: Remove the no-longer-needed Next Image CDN allowance**

Replace the `images.remotePatterns` configuration in `next.config.ts` with an empty `NextConfig` object exported as `nextConfig`.

- [ ] **Step 3: Confirm all assets are local**

Run: `node scripts/audit.mjs`

Expected: exit code 0, `Remote images: 0`, and `Missing local images: 0`.

### Task 3: Balance Wheel Accessories with source-backed products

**Files:**
- Modify: `scripts/localize-catalog.mjs`
- Modify: `lib/data/products.ts`
- Modify: `public/images/products/*`
- Test: `scripts/audit.mjs`

- [ ] **Step 1: Add the five validated source records to the localizer**

Fetch these products from their Shopify product interfaces and retain the source title, first available price, at least two source images, source vendor, product type, and a plain-text description of at least thirty characters:

- `diamondcoretools.com`: `Mini Cink Splash Pan Hook` (`id: 9063929512168`, `$40.00`)
- `diamondcoretools.com`: `Speedball Plastic Bat (Sold Individually)` (`id: 7814766002408`, `$126.00`)
- `kruegerpottery.com`: `Giffin Grip - Bumper Stop for Giffin Grip Mini` (`id: 7743838552127`, `$2.00`)
- `kruegerpottery.com`: `Giffin Grip - Mittens for Hands` (`id: 7743838060607`, `$171.00`)
- `kruegerpottery.com`: `Xiem – Batmate` (`id: 4954872053823`, `$69.00`)

- [ ] **Step 2: Remove the non-accessory catalog record**

Remove `H - 705 B Holly Base Mold Holland Mold Company` (`id: 8604997157047`) from `lib/data/products.ts` and add the five source records with `category: "wheel-accessories"`. Preserve only the first six locally downloaded images per product.

- [ ] **Step 3: Verify catalog requirements**

Run: `node scripts/audit.mjs`

Expected: exactly eight `wheel-accessories` products; each product has two or more local images; no product price is above `$200`; no description contains a thirty-day return claim.

### Task 4: Remove unsupported marketing claims and validate deployment output

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/about/page.tsx`
- Modify: `app/faq/page.tsx`
- Modify: `config/site.ts`
- Test: `npx next build`

- [ ] **Step 1: Remove invented testimonials and star treatment from the home page**

Delete the `Testimonials` / `Trusted by Makers` section from `app/page.tsx`; do not replace it with ratings, reviews, author names, or social proof.

- [ ] **Step 2: Rewrite narrative claims as neutral catalog copy**

Replace the unsupported founder, team, testing, and manufacturer-partnership assertions in `app/page.tsx`, `app/about/page.tsx`, and `app/faq/page.tsx` with claims limited to the visible product catalog and customer support channel.

- [ ] **Step 3: Preserve missing business facts as placeholders**

Leave `phone`, `address.line1`, `address.city`, and `address.zip` as `[PLACEHOLDER]` in `config/site.ts`; no actual company address, phone number, legal name, or owner information is available in the repository or request.

- [ ] **Step 4: Verify user constraints and build**

Run: `rg -n -i '30.day|thirty.day|testimonial|trusted by makers|founded by ceramicists|five-star|★★★★★' app components config lib`

Expected: no matches that assert an invented review, rating, founder story, or thirty-day return policy.

Run: `npx next build`

Expected: exit code 0 with no warnings.

### Task 5: Visual smoke test

**Files:**
- Verify: `app/globals.css`
- Verify: home, shop, category, product, cart, about, and policy routes

- [ ] **Step 1: Start the production server and inspect key routes at desktop width**

Run: `npm run start`

Inspect `/`, `/shop`, `/shop/wheel-accessories`, `/product/xiem-batmate`, `/cart`, `/about`, and `/policies/returns` at 1440px wide; confirm local images load and the return window reads 7 days.

- [ ] **Step 2: Inspect responsive layout**

Inspect the same routes at 390px wide; confirm product grids retain two columns where intended, sticky filters can scroll horizontally, and no horizontal overflow is introduced by Tailwind utility precedence.

