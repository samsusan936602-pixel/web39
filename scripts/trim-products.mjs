import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Read the generated products.ts
const tsContent = fs.readFileSync(
  path.join(__dirname, "..", "lib", "data", "products.ts"),
  "utf8"
);
const match = tsContent.match(/products: Product\[\] = (\[[\s\S]*?\]);/);
if (!match) {
  console.error("Could not parse products array");
  process.exit(1);
}
const allProducts = JSON.parse(match[1]);

console.log(`Total products: ${allProducts.length}`);

// Target: ~10 per category, 80 total
const PER_CATEGORY = 10;
const TARGET = 80;

// Group by category
const byCategory = {};
for (const p of allProducts) {
  if (!byCategory[p.category]) byCategory[p.category] = [];
  byCategory[p.category].push(p);
}

// Sort each category: prefer multi-image, lower price, available variants
for (const cat of Object.keys(byCategory)) {
  byCategory[cat].sort((a, b) => {
    // Prefer 2+ images
    const aImgs = a.images.length >= 2 ? 1 : 0;
    const bImgs = b.images.length >= 2 ? 1 : 0;
    if (aImgs !== bImgs) return bImgs - aImgs;
    // Prefer available variants
    const aAvail = a.variants.filter(v => v.available).length;
    const bAvail = b.variants.filter(v => v.available).length;
    if (aAvail !== bAvail) return bAvail - aAvail;
    // Prefer lower price (more realistic)
    return a.price - b.price;
  });
}

// Select products
const selected = [];
const categories = Object.keys(byCategory).sort();

for (const cat of categories) {
  const items = byCategory[cat].slice(0, PER_CATEGORY);
  selected.push(...items);
  console.log(`  ${cat}: ${items.length}`);
}

// Ensure at least one low-price product ($3.99-$6.99)
const hasLowPrice = selected.some(p => p.price >= 3.99 && p.price <= 6.99);
if (!hasLowPrice) {
  // Find one and swap it in
  const lowPriceProduct = allProducts.find(p => p.price >= 3.99 && p.price <= 6.99);
  if (lowPriceProduct) {
    // Replace last product in same category
    const catIdx = selected.findIndex(p => p.category === lowPriceProduct.category);
    if (catIdx !== -1) {
      selected[catIdx] = lowPriceProduct;
    } else {
      selected.push(lowPriceProduct);
    }
  }
}

// Ensure slug uniqueness
const slugSet = new Set();
for (const p of selected) {
  let slug = p.slug;
  let counter = 2;
  while (slugSet.has(slug)) {
    slug = `${p.slug}-${counter}`;
    counter++;
  }
  p.slug = slug;
  slugSet.add(slug);
}

// Re-mark featured (first from each category)
for (const p of selected) p.featured = false;
const featuredCats = new Set();
for (const p of selected) {
  if (!featuredCats.has(p.category) && featuredCats.size < 8) {
    p.featured = true;
    featuredCats.add(p.category);
  }
}

console.log(`\nFinal selected: ${selected.length}`);

// Stats
const cats = {};
for (const p of selected) cats[p.category] = (cats[p.category] || 0) + 1;
console.log("Distribution:", cats);
const multiImg = selected.filter(p => p.images.length >= 2).length;
console.log("Multi-image:", multiImg);
const lowPrice = selected.filter(p => p.price >= 3.99 && p.price <= 6.99);
console.log("Low price:", lowPrice.length, lowPrice.map(p => `${p.title} $${p.price}`));

// Generate TypeScript
const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(selected, null, 2)};

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getAllProductSlugs(): string[] {
  return products.map((p) => p.slug);
}
`;

const outPath = path.join(__dirname, "..", "lib", "data", "products.ts");
fs.writeFileSync(outPath, ts);
console.log(`\nWritten ${selected.length} products to ${outPath}`);
