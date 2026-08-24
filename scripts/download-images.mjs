import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Read current products
const tsContent = fs.readFileSync(path.join(__dirname, "..", "lib", "data", "products.ts"), "utf8");
const match = tsContent.match(/products: Product\[\] = (\[[\s\S]*?\]);/);
const products = JSON.parse(match[1]);

// Collect all unique image URLs
const allUrls = new Set();
products.forEach(p => {
  p.images.forEach(url => allUrls.add(url));
});

console.log(`Total unique images to download: ${allUrls.size}`);

const imagesDir = path.join(__dirname, "..", "public", "images", "products");
fs.mkdirSync(imagesDir, { recursive: true });

// Also collect hero/about images
const heroImages = [
  "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1920&q=80",
  "https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=1200&q=80",
  "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=800&q=80",
  "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80",
];

const heroDir = path.join(__dirname, "..", "public", "images", "hero");
fs.mkdirSync(heroDir, { recursive: true });

function extFromUrl(url) {
  const m = url.match(/\.(jpg|jpeg|png|webp|gif)/i);
  return m ? m[1].toLowerCase() : "jpg";
}

function hashUrl(url) {
  let h = 0;
  for (let i = 0; i < url.length; i++) {
    h = ((h << 5) - h + url.charCodeAt(i)) | 0;
  }
  return Math.abs(h).toString(36);
}

async function downloadImage(url, destPath) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" },
    });
    if (!res.ok) { console.log(`  FAIL ${res.status}: ${url.slice(-60)}`); return false; }
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(destPath, buf);
    return true;
  } catch (e) {
    console.log(`  ERROR: ${e.message} - ${url.slice(-60)}`);
    return false;
  }
}

async function main() {
  let downloaded = 0;
  let failed = 0;

  // Download product images
  for (const url of allUrls) {
    const hash = hashUrl(url);
    const ext = extFromUrl(url);
    const filename = `${hash}.${ext}`;
    const destPath = path.join(imagesDir, filename);

    // Skip if already downloaded
    if (fs.existsSync(destPath) && fs.statSync(destPath).size > 0) {
      downloaded++;
      continue;
    }

    const ok = await downloadImage(url, destPath);
    if (ok) {
      downloaded++;
      if (downloaded % 20 === 0) console.log(`  Downloaded ${downloaded}/${allUrls.size}`);
    } else {
      failed++;
    }
  }

  console.log(`Product images: ${downloaded} downloaded, ${failed} failed`);

  // Download hero images
  console.log("\nDownloading hero/about images...");
  const heroMap = {};
  for (const url of heroImages) {
    const hash = hashUrl(url);
    const ext = extFromUrl(url);
    const filename = `${hash}.${ext}`;
    const destPath = path.join(heroDir, filename);

    if (!fs.existsSync(destPath) || fs.statSync(destPath).size === 0) {
      const ok = await downloadImage(url, destPath);
      console.log(`  ${ok ? "OK" : "FAIL"}: ${filename}`);
    }
    heroMap[url] = `/images/hero/${filename}`;
  }

  // Now update products.ts to use local paths
  const updatedProducts = products.map(p => ({
    ...p,
    images: p.images.map(url => {
      const hash = hashUrl(url);
      const ext = extFromUrl(url);
      return `/images/products/${hash}.${ext}`;
    }),
  }));

  // Write updated products.ts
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
  console.log(`\nUpdated products.ts with local image paths`);

  // Write hero image mapping for use in components
  const heroTs = `export const heroImages = ${JSON.stringify(heroMap, null, 2)};
`;
  fs.writeFileSync(path.join(__dirname, "..", "lib", "data", "heroImages.ts"), heroTs);
  console.log("Written heroImages.ts");
}

main().catch(console.error);
