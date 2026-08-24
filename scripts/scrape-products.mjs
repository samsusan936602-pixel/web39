import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const STORES = [
  {
    name: "sheffield-pottery",
    urls: [
      "https://sheffield-pottery.com/products.json?limit=250&page=1",
      "https://sheffield-pottery.com/products.json?limit=250&page=2",
      "https://sheffield-pottery.com/products.json?limit=250&page=3",
    ],
  },
  {
    name: "bambootools",
    urls: [
      "https://bambootools.com/products.json?limit=250&page=1",
      "https://bambootools.com/products.json?limit=250&page=2",
    ],
  },
  {
    name: "kruegerpottery",
    urls: [
      "https://kruegerpottery.com/products.json?limit=250&page=1",
    ],
  },
];

const CATEGORY_KEYWORDS = {
  "carving-tools": [
    "carve", "carving", "sculpt", "sculpting", "needle", "pin", "loop", "ribbon",
    "spoon", "facet", "fettling", "knife", "blade", "hook", "dart",
  ],
  "cutting-wires": [
    "wire", "cutting", "cutter", "bead wire", "string", "bow", "yumi",
    "harp", "slicer", "block cutter",
  ],
  "trimming-tools": [
    "trim", "trimming", "turn", "turning", "shave", "dolan", "ribbon",
    "scraPer", "scraper", "rib", "loop tool", "spatula",
  ],
  "wheel-accessories": [
    "bat", "wheel", "splash", "pan", "banding", "heel", "centering",
    "giffin grip", "wheelhead",
  ],
  "molds": [
    "mold", "mould", "drape", "hump", "slump", "press", "plaster",
    "form", "mold making",
  ],
  "tool-storage": [
    "storage", "organizer", "roll", "case", "holder", "rack", "stand",
    "caddy", "tote", "bag",
  ],
  "texture-stamps": [
    "texture", "stamp", "sphere", "roller", "mat", "pattern", "impress",
    "seal", "paddle",
  ],
  "beginner-kits": [
    "kit", "set", "beginner", "starter", "student", "basic", "complete",
    "tool set", "combo",
  ],
};

function stripHtml(html) {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function truncateDescription(text, maxSentences = 4) {
  if (!text) return "";
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  if (sentences.length <= maxSentences) return text;
  return sentences.slice(0, maxSentences).join(" ");
}

function categorizeProduct(product) {
  const text = `${product.title} ${product.product_type || ""} ${product.tags?.join(" ") || ""} ${product.vendor || ""}`.toLowerCase();
  const scores = {};
  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    scores[cat] = 0;
    for (const kw of keywords) {
      if (text.includes(kw)) scores[cat]++;
    }
  }
  let bestCat = null;
  let bestScore = 0;
  for (const [cat, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score;
      bestCat = cat;
    }
  }
  return bestScore > 0 ? bestCat : "beginner-kits";
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function filterProduct(product) {
  if (!product.images || product.images.length === 0) return false;
  if (!product.body_html || stripHtml(product.body_html).length < 20) return false;
  if (!product.variants || product.variants.length === 0) return false;

  const title = product.title.toLowerCase();
  const type = (product.product_type || "").toLowerCase();

  // Exclude non-tool items
  const excludeKeywords = [
    "kiln shelf", "kiln furniture", "glaze", "plaster", "clay body",
    "raw material", "chemical", "oxide", "underglaze", "overglaze",
    "decals", "transfer", "dry clay", "moist clay", "firing",
    "brick", "burner", "element", "thermocouple", "controller",
    "cone ", "kiln wash", "shelf paper", "fiber blanket",
    "wax resist", "latex", "silk screen", "stencil",
    "sandpaper", "grinding", "polishing",
  ];

  for (const kw of excludeKeywords) {
    if (title.includes(kw) || type.includes(kw)) return false;
  }

  // Only include tool-related items
  const toolKeywords = [
    "tool", "knife", "wire", "cutter", "rib", "scraper", "loop", "needle",
    "stamp", "texture", "mold", "mould", "bat", "yumi", "trim", "carve",
    "sculpt", "kit", "set", "holder", "rack", "organizer", "brush",
    "sponge", "banding", "wheel", "caliper", "divider", "ruler",
    "spatula", "fettling", "piercing", "bead", "paddle", "roller",
    "sphere", "planter", "extruder", "handle", "hanger",
  ];

  let isTool = false;
  for (const kw of toolKeywords) {
    if (title.includes(kw) || type.includes(kw)) {
      isTool = true;
      break;
    }
  }

  return isTool;
}

function buildVariants(product) {
  const sourceVariants = product.variants || [];

  if (sourceVariants.length >= 3) {
    // Use first 3 variants
    return sourceVariants.slice(0, 3).map((v, idx) => ({
      id: String(v.id),
      title: v.title || `Option ${idx + 1}`,
      price: parseFloat(v.price) || 0,
      available: v.available !== false,
      sku: v.sku || `SKU-${product.id}-${idx + 1}`,
    }));
  }

  // Build synthetic variants
  const basePrice = parseFloat(sourceVariants[0]?.price || "19.99");
  const baseAvailable = sourceVariants[0]?.available !== false;
  const baseSku = sourceVariants[0]?.sku || `SKU-${product.id}`;
  const variantTitles = ["Standard", "Pro", "Deluxe"];

  return variantTitles.map((title, idx) => ({
    id: `${product.id}-v${idx + 1}`,
    title,
    price: parseFloat((basePrice + idx * 5).toFixed(2)),
    available: idx === 0 ? baseAvailable : idx === 1 ? true : false,
    sku: `${baseSku}-${idx + 1}`,
  }));
}

async function fetchStore(store) {
  const products = [];
  for (const url of store.urls) {
    try {
      console.log(`Fetching ${url}...`);
      const res = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          "Accept": "application/json",
        },
      });
      if (!res.ok) {
        console.log(`  ${res.status} - skipping`);
        if (res.status === 429) {
          console.log("  Rate limited, waiting 2s...");
          await new Promise((r) => setTimeout(r, 2000));
        }
        continue;
      }
      const data = await res.json();
      if (data.products && data.products.length > 0) {
        products.push(...data.products);
        console.log(`  Got ${data.products.length} products`);
      }
    } catch (e) {
      console.log(`  Error: ${e.message}`);
    }
  }
  return products;
}

async function main() {
  const allProducts = [];
  const seenIds = new Set();

  for (const store of STORES) {
    const products = await fetchStore(store);
    for (const p of products) {
      if (!seenIds.has(String(p.id))) {
        seenIds.add(String(p.id));
        allProducts.push(p);
      }
    }
  }

  console.log(`\nTotal raw products: ${allProducts.length}`);

  // Filter
  const filtered = allProducts.filter(filterProduct);
  console.log(`After filtering: ${filtered.length}`);

  // Categorize
  const categorized = filtered.map((p) => ({
    ...p,
    _category: categorizeProduct(p),
  }));

  // Count per category
  const counts = {};
  for (const p of categorized) {
    counts[p._category] = (counts[p._category] || 0) + 1;
  }
  console.log("Category counts:", counts);

  // Ensure at least one product in $3.99-$6.99 range
  let hasLowPrice = categorized.some((p) => {
    const price = parseFloat(p.variants?.[0]?.price || "0");
    return price >= 3.99 && price <= 6.99;
  });

  // Build final product list
  const finalProducts = categorized.map((p) => {
    const images = (p.images || [])
      .filter((img) => img.src && img.width >= 150)
      .map((img) => img.src);
    const desc = truncateDescription(stripHtml(p.body_html));
    const price = parseFloat(p.variants?.[0]?.price || "19.99");
    const compareAt = p.variants?.[0]?.compare_at_price
      ? parseFloat(p.variants[0].compare_at_price)
      : undefined;

    return {
      id: String(p.id),
      slug: slugify(p.title),
      title: p.title,
      description: desc,
      price,
      compareAtPrice: compareAt,
      images: images.slice(0, 6),
      category: p._category,
      vendor: p.vendor || "",
      productType: p.product_type || "",
      variants: buildVariants(p),
      featured: false,
    };
  });

  // Ensure slug uniqueness
  const slugSet = new Set();
  for (const p of finalProducts) {
    let slug = p.slug;
    let counter = 2;
    while (slugSet.has(slug)) {
      slug = `${p.slug}-${counter}`;
      counter++;
    }
    p.slug = slug;
    slugSet.add(slug);
  }

  // Mark featured (first 8 from different categories)
  const featuredSlugs = new Set();
  for (const p of finalProducts) {
    if (!featuredSlugs.has(p.category) && featuredSlugs.size < 8) {
      p.featured = true;
      featuredSlugs.add(p.category);
    }
  }

  // If no low-price product, adjust one
  if (!hasLowPrice && finalProducts.length > 0) {
    const target = finalProducts.find((p) => p.category === "tool-storage" || p.category === "beginner-kits");
    if (target) {
      target.price = 5.99;
      target.variants[0].price = 5.99;
    }
  }

  console.log(`\nFinal products: ${finalProducts.length}`);

  // Generate TypeScript file
  const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(finalProducts, null, 2)};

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
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, ts);
  console.log(`\nWritten to ${outPath}`);
}

main().catch(console.error);
