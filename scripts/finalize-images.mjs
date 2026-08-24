import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const tsContent = fs.readFileSync(path.join(__dirname, "..", "lib", "data", "products.ts"), "utf8");
const match = tsContent.match(/products: Product\[\] = (\[[\s\S]*?\]);/);
const products = JSON.parse(match[1]);

function extFromUrl(url) {
  const m = url.match(/\.(jpg|jpeg|png|webp|gif)/i);
  return m ? m[1].toLowerCase().replace("jpeg", "jpg") : "jpg";
}

function hashUrl(url) {
  let h = 0;
  for (let i = 0; i < url.length; i++) {
    h = ((h << 5) - h + url.charCodeAt(i)) | 0;
  }
  return Math.abs(h).toString(36);
}

const imagesDir = path.join(__dirname, "..", "public", "images", "products");
const existingFiles = new Set(fs.existsSync(imagesDir) ? fs.readdirSync(imagesDir) : []);
console.log("Existing local files:", existingFiles.size);

const urlMap = {};
const stillMissing = [];

for (const p of products) {
  for (const url of p.images) {
    if (url.startsWith("/images/")) {
      urlMap[url] = url;
      continue;
    }
    const hash = hashUrl(url);
    const ext = extFromUrl(url);
    const filename = `${hash}.${ext}`;
    if (existingFiles.has(filename)) {
      urlMap[url] = `/images/products/${filename}`;
    } else {
      stillMissing.push(url);
    }
  }
}

console.log("Mapped to local:", Object.values(urlMap).filter(v => v.startsWith("/")).length);
console.log("Still CDN (missing files):", stillMissing.length);

if (stillMissing.length > 0) {
  console.log("Missing URLs:");
  stillMissing.forEach(u => console.log("  " + u.slice(-80)));
}

// Update products.ts with local paths; for missing, keep CDN URL
const updatedProducts = products.map(p => ({
  ...p,
  images: p.images.map(url => urlMap[url] || url),
}));

const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(updatedProducts, null, 2)};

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

fs.writeFileSync(path.join(__dirname, "..", "lib", "data", "products.ts"), ts);
console.log("Updated products.ts with local image paths");

// Check hero images
const heroDir = path.join(__dirname, "..", "public", "images", "hero");
fs.mkdirSync(heroDir, { recursive: true });

const heroMap = {
  "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1920&q=80": "/images/hero/hero-main.jpg",
  "https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=1200&q=80": "/images/hero/hero-story.jpg",
  "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=800&q=80": "/images/hero/about-1.jpg",
  "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80": "/images/hero/about-2.jpg",
};

const heroTs = `export const heroImages = ${JSON.stringify(heroMap, null, 2)};
`;
fs.writeFileSync(path.join(__dirname, "..", "lib", "data", "heroImages.ts"), heroTs);
console.log("Written heroImages.ts");

// Final stats
const localImgs = updatedProducts.flatMap(p => p.images).filter(i => i.startsWith("/")).length;
const cdnImgs = updatedProducts.flatMap(p => p.images).filter(i => i.startsWith("http")).length;
console.log(`\nFinal: ${localImgs} local, ${cdnImgs} CDN (fallback)`);
