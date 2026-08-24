import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const productsPath = path.join(root, "lib", "data", "products.ts");
const productImagesDir = path.join(root, "public", "images", "products");
const heroImagesDir = path.join(root, "public", "images", "hero");

const heroSources = [
  ["https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1920&q=80", "hero-main.jpg"],
  ["https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=1200&q=80", "hero-story.jpg"],
  ["https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?w=800&q=80", "about-1.jpg"],
  ["https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80", "about-2.jpg"],
];

const wheelSources = [
  { host: "diamondcoretools.com", page: 2, id: "9063929512168" },
  { host: "diamondcoretools.com", page: 4, id: "7814766002408" },
  { host: "kruegerpottery.com", page: 1, id: "7743838552127" },
  { host: "kruegerpottery.com", page: 1, id: "7743838060607" },
  { host: "kruegerpottery.com", page: 6, id: "4954872053823" },
];

function stripHtml(html) {
  return (html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function extFromUrl(url) {
  const match = url.match(/\.(jpg|jpeg|png|webp|gif)(?:\?|$)/i);
  return match ? match[1].toLowerCase().replace("jpeg", "jpg") : "jpg";
}

function hashUrl(url) {
  let hash = 0;
  for (let index = 0; index < url.length; index += 1) {
    hash = ((hash << 5) - hash + url.charCodeAt(index)) | 0;
  }
  return Math.abs(hash).toString(36);
}

function imagePath(url) {
  return `/images/products/${hashUrl(url)}.${extFromUrl(url)}`;
}

async function fetchWithRetry(url, attempts = 3) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30_000);
    try {
      const response = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; KilnAndHandCatalog/1.0)" },
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response;
    } catch (error) {
      lastError = error;
      if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, attempt * 1_000));
    } finally {
      clearTimeout(timeout);
    }
  }
  throw new Error(`Failed to fetch ${url}: ${lastError?.message || "unknown error"}`);
}

async function downloadImage(url, destination) {
  if (fs.existsSync(destination) && fs.statSync(destination).size > 100) return;
  console.log(`Downloading ${path.basename(destination)}`);
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20_000);
    try {
      const response = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; KilnAndHandCatalog/1.0)" },
        signal: controller.signal,
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = Buffer.from(await response.arrayBuffer());
      if (data.length <= 100) throw new Error("Image response is too small");
      fs.writeFileSync(destination, data);
      return;
    } catch (error) {
      lastError = error;
      if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, attempt * 1_000));
    } finally {
      clearTimeout(timeout);
    }
  }
  throw new Error(`Failed to download ${url}: ${lastError?.message || "unknown error"}`);
}

async function downloadWithConcurrency(tasks, concurrency = 4) {
  let nextIndex = 0;
  const worker = async () => {
    while (nextIndex < tasks.length) {
      const taskIndex = nextIndex;
      nextIndex += 1;
      await tasks[taskIndex]();
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, tasks.length) }, worker));
}

async function fetchWheelProduct({ host, page, id }) {
  const response = await fetchWithRetry(`https://${host}/products.json?limit=250&page=${page}`);
  const data = await response.json();
  const product = data.products?.find((item) => String(item.id) === id);
  if (!product) throw new Error(`Product ${id} was not found on ${host} page ${page}`);

  const description = stripHtml(product.body_html);
  const price = Number(product.variants?.[0]?.price);
  if (product.images.length < 2 || description.length < 30 || price < 2 || price > 200) {
    throw new Error(`Product ${product.title} does not meet catalog requirements`);
  }
  return product;
}

function sourceProductToCatalog(product) {
  const variants = product.variants.slice(0, 6).map((variant) => ({
    id: String(variant.id),
    title: variant.title || "Default Title",
    price: Number(variant.price),
    available: variant.available !== false,
    sku: variant.sku || String(variant.id),
  }));

  return {
    id: String(product.id),
    slug: slugify(product.title),
    title: product.title,
    description: stripHtml(product.body_html),
    price: Number(product.variants[0].price),
    ...(product.variants[0].compare_at_price
      ? { compareAtPrice: Number(product.variants[0].compare_at_price) }
      : {}),
    images: product.images.slice(0, 6).map((image) => image.src),
    category: "wheel-accessories",
    vendor: product.vendor || "",
    productType: product.product_type || "",
    variants,
    featured: false,
  };
}

function renderProducts(products) {
  return `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(products, null, 2)};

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
}

async function main() {
  fs.mkdirSync(productImagesDir, { recursive: true });
  fs.mkdirSync(heroImagesDir, { recursive: true });

  const content = fs.readFileSync(productsPath, "utf8");
  const match = content.match(/products: Product\[\] = (\[[\s\S]*?\]);/);
  if (!match) throw new Error("Could not read the static products array");
  const existingProducts = JSON.parse(match[1]);

  const wheelProducts = await Promise.all(wheelSources.map(fetchWheelProduct));
  const replacementProducts = wheelProducts.map(sourceProductToCatalog);
  const replacementIds = new Set(replacementProducts.map((product) => product.id));
  const products = [
    ...existingProducts.filter(
      (product) => product.id !== "8604997157047" && !replacementIds.has(product.id)
    ),
    ...replacementProducts,
  ];

  const productUrls = [...new Set(products.flatMap((product) => product.images))]
    .filter((url) => /^https?:\/\//.test(url));
  console.log(`Downloading ${heroSources.length} hero images and ${productUrls.length} product images...`);

  for (const [url, filename] of heroSources) {
    await downloadImage(url, path.join(heroImagesDir, filename));
  }
  await downloadWithConcurrency(
    productUrls.map((url) => () =>
      downloadImage(url, path.join(productImagesDir, path.basename(imagePath(url))))
    )
  );

  const localizedProducts = products.map((product) => ({
    ...product,
    images: product.images.map((url) => (/^https?:\/\//.test(url) ? imagePath(url) : url)),
  }));
  fs.writeFileSync(productsPath, renderProducts(localizedProducts));

  const wheelCount = localizedProducts.filter((product) => product.category === "wheel-accessories").length;
  if (wheelCount !== 8) throw new Error(`Expected 8 wheel accessories, found ${wheelCount}`);
  console.log(`Localized ${productUrls.length} product images. Wheel accessories: ${wheelCount}.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
