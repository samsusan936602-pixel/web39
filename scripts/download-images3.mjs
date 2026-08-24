import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const tsContent = fs.readFileSync(path.join(__dirname, "..", "lib", "data", "products.ts"), "utf8");
const match = tsContent.match(/products: Product\[\] = (\[[\s\S]*?\]);/);
const products = JSON.parse(match[1]);

const allUrls = new Set();
products.forEach(p => p.images.forEach(url => allUrls.add(url)));
const urlList = [...allUrls];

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

async function downloadOne(url, destPath) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36" },
      redirect: "follow",
    });
    clearTimeout(timer);
    if (!res.ok) return false;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 100) return false;
    fs.writeFileSync(destPath, buf);
    return true;
  } catch {
    clearTimeout(timer);
    return false;
  }
}

async function main() {
  // Build URL->localPath map, only for URLs not yet local
  const urlMap = {};
  let toDownload = [];

  for (const url of urlList) {
    if (url.startsWith("/images/")) {
      urlMap[url] = url;
      continue;
    }
    const hash = hashUrl(url);
    const ext = extFromUrl(url);
    const filename = `${hash}.${ext}`;
    const destPath = path.join(imagesDir, filename);
    const localPath = `/images/products/${filename}`;

    if (fs.existsSync(destPath) && fs.statSync(destPath).size > 100) {
      urlMap[url] = localPath;
    } else {
      toDownload.push({ url, destPath, localPath });
    }
  }

  console.log(`Already local: ${Object.keys(urlMap).length}, To download: ${toDownload.length}`);

  // Download one at a time to avoid timeouts
  for (let i = 0; i < toDownload.length; i++) {
    const { url, destPath, localPath } = toDownload[i];
    const ok = await downloadOne(url, destPath);
    if (ok) {
      urlMap[url] = localPath;
    } else {
      // Try clean URL without query params
      const cleanUrl = url.split("?")[0];
      if (cleanUrl !== url) {
        const ok2 = await downloadOne(cleanUrl, destPath);
        if (ok2) {
          urlMap[url] = localPath;
        } else {
          urlMap[url] = url; // fallback to CDN
        }
      } else {
        urlMap[url] = url;
      }
    }
    if ((i + 1) % 10 === 0 || i === toDownload.length - 1) {
      const local = Object.values(urlMap).filter(v => v.startsWith("/")).length;
      console.log(`  ${i + 1}/${toDownload.length} done (${local} total local)`);
    }
  }

  const localCount = Object.values(urlMap).filter(v => v.startsWith("/")).length;
  console.log(`Final: ${localCount}/${urlList.length} local`);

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
      const ok = await downloadOne(url, destPath);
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
