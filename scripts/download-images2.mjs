import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const tsContent = fs.readFileSync(path.join(__dirname, "..", "lib", "data", "products.ts"), "utf8");
const match = tsContent.match(/products: Product\[\] = (\[[\s\S]*?\]);/);
const products = JSON.parse(match[1]);

// Collect all unique image URLs
const allUrls = new Set();
products.forEach(p => p.images.forEach(url => allUrls.add(url)));
const urlList = [...allUrls];
console.log(`Total unique images: ${urlList.length}`);

const imagesDir = path.join(__dirname, "..", "public", "images", "products");
fs.mkdirSync(imagesDir, { recursive: true });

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

async function downloadWithTimeout(url, destPath, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36" },
      redirect: "follow",
    });
    clearTimeout(timer);
    if (!res.ok) return false;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 100) return false; // Too small, likely error page
    fs.writeFileSync(destPath, buf);
    return true;
  } catch {
    clearTimeout(timer);
    return false;
  }
}

async function downloadBatch(urls, batchSize = 8) {
  const results = {};
  for (let i = 0; i < urls.length; i += batchSize) {
    const batch = urls.slice(i, i + batchSize);
    const promises = batch.map(async (url) => {
      const hash = hashUrl(url);
      const ext = extFromUrl(url);
      const filename = `${hash}.${ext}`;
      const destPath = path.join(imagesDir, filename);

      if (fs.existsSync(destPath) && fs.statSync(destPath).size > 100) {
        results[url] = `/images/products/${filename}`;
        return;
      }

      const ok = await downloadWithTimeout(url, destPath);
      if (ok) {
        results[url] = `/images/products/${filename}`;
      } else {
        // Try without query params
        const cleanUrl = url.split("?")[0];
        if (cleanUrl !== url) {
          const ok2 = await downloadWithTimeout(cleanUrl, destPath);
          if (ok2) {
            results[url] = `/images/products/${filename}`;
            return;
          }
        }
        // Fallback: keep original URL
        results[url] = url;
      }
    });
    await Promise.all(promises);
    const done = Math.min(i + batchSize, urls.length);
    if (done % 40 === 0 || done === urls.length) {
      const local = Object.values(results).filter(r => r.startsWith("/")).length;
      console.log(`  Processed ${done}/${urls.length} (${local} local)`);
    }
  }
  return results;
}

async function main() {
  console.log("Downloading product images...");
  const urlMap = await downloadBatch(urlList);

  const localCount = Object.values(urlMap).filter(r => r.startsWith("/")).length;
  const failCount = Object.values(urlMap).filter(r => !r.startsWith("/")).length;
  console.log(`Done: ${localCount} local, ${failCount} fallback to CDN`);

  // Update products.ts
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
  console.log("Updated products.ts");

  // Download hero images
  const heroImages = [
    { url: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1920&q=80", name: "hero-main.jpg" },
    { url: "https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=1200&q=80", name: "hero-story.jpg" },
    { url: "https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=800&q=80", name: "about-1.jpg" },
    { url: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80", name: "about-2.jpg" },
  ];

  const heroDir = path.join(__dirname, "..", "public", "images", "hero");
  fs.mkdirSync(heroDir, { recursive: true });

  const heroMap = {};
  for (const { url, name } of heroImages) {
    const destPath = path.join(heroDir, name);
    if (!fs.existsSync(destPath) || fs.statSync(destPath).size < 100) {
      const ok = await downloadWithTimeout(url, destPath, 20000);
      console.log(`  Hero ${name}: ${ok ? "OK" : "FAIL"}`);
    }
    heroMap[url] = `/images/hero/${name}`;
  }

  const heroTs = `export const heroImages = ${JSON.stringify(heroMap, null, 2)};
`;
  fs.writeFileSync(path.join(__dirname, "..", "lib", "data", "heroImages.ts"), heroTs);
  console.log("Written heroImages.ts");
}

main().catch(console.error);
