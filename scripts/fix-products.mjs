import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Read current products
const tsContent = fs.readFileSync(path.join(__dirname, "..", "lib", "data", "products.ts"), "utf8");
const match = tsContent.match(/products: Product\[\] = (\[[\s\S]*?\]);/);
const currentProducts = JSON.parse(match[1]);

// Read the full 620-product pool (re-scrape not needed, parse from the original scrape)
// We need to re-fetch to get the full pool. Let's read from the current file and also
// re-run the scrape logic inline.

// Actually, let's just remove bad products and fix the remaining ones.
// Then we'll fetch additional products to fill gaps.

const REMOVE_TITLES = [
  // Kilns
  /kiln package/i,
  /pottery wheel/i,
  // Non-tool
  /stain remov|kiss off/i,
  // Heavy equipment
  /gt-800|sirius|andromeda/i,
];

let filtered = currentProducts.filter(p => {
  for (const pattern of REMOVE_TITLES) {
    if (pattern.test(p.title)) return false;
  }
  return true;
});

console.log("After removing kilns/wheels/non-tools:", filtered.length);

// Fix short descriptions by adding context
const descFixes = {
  "Mug Handle Form Set by San Bao": "Set of 9 wooden handle forms for creating consistent mug handles. These forms help potters shape and attach uniform handles with ease. Made from durable wood, they are essential tools for production potters and beginners alike.",
  "Rectangle Drape Mold": "This rectangle drape mold measures 12.5\" x 7\" x 2\" (31.8 x 17.8 x 5.1 cm). Drape molds are perfect for creating consistent slab-formed pieces. Simply roll out a clay slab and drape it over the mold to create uniform shapes every time.",
  '8" Plasti-Bat W/6" Holes': "The 8\" Plasti-Bat with 6\" holes is a durable plastic bat designed for pottery wheels with 6\" pin spacing. Made from high-impact plastic, it provides a smooth, non-porous surface that resists warping and is easy to clean. Essential for wheel-throwing potters who need reliable bat systems.",
  '12" Plasti-Bat W/10" Holes': "The 12\" Plasti-Bat with 10\" holes is a premium plastic bat for larger pottery wheels with 10\" pin spacing. Its rugged construction ensures years of use without warping. The smooth surface allows for easy removal of finished pieces and quick cleanup.",
};

filtered = filtered.map(p => {
  for (const [key, desc] of Object.entries(descFixes)) {
    if (p.title.includes(key)) {
      p.description = desc;
    }
  }
  return p;
});

// Remove products with only 1 image (spec requires 2+)
const multiImg = filtered.filter(p => p.images.length >= 2);
const singleImg = filtered.filter(p => p.images.length < 2);
console.log("Multi-image products:", multiImg.length);
console.log("Single-image products removed:", singleImg.length);
console.log("  Removed:", singleImg.map(p => p.title).join(", "));

// Now we need to fill back up to 80. Let's fetch more products.
// We'll fetch from the stores again and find good replacements.
const STORES = [
  "https://sheffield-pottery.com/products.json?limit=250&page=1",
  "https://sheffield-pottery.com/products.json?limit=250&page=2",
  "https://bambootools.com/products.json?limit=250&page=1",
  "https://kruegerpottery.com/products.json?limit=250&page=1",
];

const CATEGORY_KEYWORDS = {
  "carving-tools": ["carve","carving","sculpt","needle","pin","loop","ribbon","spoon","facet","fettling","knife","blade","hook"],
  "cutting-wires": ["wire","cutting","cutter","bead wire","string","bow","yumi","harp","slicer"],
  "trimming-tools": ["trim","trimming","turn","turning","shave","dolan","ribbon","scraper","rib","loop tool","spatula"],
  "wheel-accessories": ["bat","wheel","splash","pan","banding","centering","giffin grip","wheelhead"],
  "molds": ["mold","mould","drape","hump","slump","press","plaster","form"],
  "tool-storage": ["storage","organizer","roll","case","holder","rack","stand","caddy","tote","bag"],
  "texture-stamps": ["texture","stamp","sphere","roller","mat","pattern","impress","seal","paddle"],
  "beginner-kits": ["kit","set","beginner","starter","student","basic","complete","tool set","combo"],
};

function stripHtml(html) {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g," ").trim();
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
    for (const kw of keywords) { if (text.includes(kw)) scores[cat]++; }
  }
  let bestCat = null, bestScore = 0;
  for (const [cat, score] of Object.entries(scores)) {
    if (score > bestScore) { bestScore = score; bestCat = cat; }
  }
  return bestScore > 0 ? bestCat : "beginner-kits";
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function filterProduct(product, existingIds) {
  if (existingIds.has(String(product.id))) return false;
  if (!product.images || product.images.length < 2) return false;
  if (!product.body_html || stripHtml(product.body_html).length < 30) return false;
  if (!product.variants || product.variants.length === 0) return false;
  
  const title = product.title.toLowerCase();
  const type = (product.product_type || "").toLowerCase();
  
  const excludeKeywords = [
    "kiln shelf","kiln furniture","glaze","plaster","clay body","raw material",
    "chemical","oxide","underglaze","overglaze","decals","transfer","dry clay",
    "moist clay","firing","brick","burner","element","thermocouple","controller",
    "cone ","kiln wash","shelf paper","fiber blanket","wax resist","latex",
    "silk screen","stencil","sandpaper","grinding","polishing","stain remov",
    "kiss off","kiln package","pottery wheel","sanding sponge",
  ];
  for (const kw of excludeKeywords) {
    if (title.includes(kw) || type.includes(kw)) return false;
  }
  
  const toolKeywords = [
    "tool","knife","wire","cutter","rib","scraper","loop","needle","stamp",
    "texture","mold","mould","bat","yumi","trim","carve","sculpt","kit","set",
    "holder","rack","organizer","brush","sponge","banding","caliper","divider",
    "spatula","fettling","piercing","bead","paddle","roller","sphere","extruder",
    "handle","hanger","pen","calligraphy",
  ];
  let isTool = false;
  for (const kw of toolKeywords) {
    if (title.includes(kw) || type.includes(kw)) { isTool = true; break; }
  }
  return isTool;
}

function buildVariants(product) {
  const sourceVariants = product.variants || [];
  if (sourceVariants.length >= 3) {
    return sourceVariants.slice(0, 3).map((v, idx) => ({
      id: String(v.id),
      title: v.title || `Option ${idx + 1}`,
      price: parseFloat(v.price) || 0,
      available: v.available !== false,
      sku: v.sku || `SKU-${product.id}-${idx + 1}`,
    }));
  }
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

// Fetch additional products
async function fetchMore() {
  const existingIds = new Set(filtered.map(p => p.id));
  const existingSlugs = new Set(filtered.map(p => p.slug));
  const needed = 80 - filtered.length;
  console.log(`\nNeed ${needed} more products to reach 80`);

  if (needed <= 0) return [];

  const newProducts = [];
  for (const url of STORES) {
    if (newProducts.length >= needed) break;
    try {
      console.log(`Fetching ${url}...`);
      const res = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" },
      });
      if (!res.ok) { console.log(`  ${res.status} - skipping`); continue; }
      const data = await res.json();
      if (!data.products) continue;
      
      for (const p of data.products) {
        if (newProducts.length >= needed) break;
        if (!filterProduct(p, existingIds)) continue;
        
        const images = (p.images || []).filter(img => img.src && img.width >= 150).map(img => img.src);
        if (images.length < 2) continue;
        
        const desc = truncateDescription(stripHtml(p.body_html));
        if (desc.length < 30) continue;
        
        const price = parseFloat(p.variants?.[0]?.price || "19.99");
        if (price > 200) continue; // Skip expensive items
        
        let slug = slugify(p.title);
        let counter = 2;
        while (existingSlugs.has(slug)) { slug = `${slugify(p.title)}-${counter}`; counter++; }
        existingSlugs.add(slug);
        existingIds.add(String(p.id));
        
        newProducts.push({
          id: String(p.id),
          slug,
          title: p.title,
          description: desc,
          price,
          compareAtPrice: p.variants?.[0]?.compare_at_price ? parseFloat(p.variants[0].compare_at_price) : undefined,
          images: images.slice(0, 6),
          category: categorizeProduct(p),
          vendor: p.vendor || "",
          productType: p.product_type || "",
          variants: buildVariants(p),
          featured: false,
        });
      }
    } catch (e) {
      console.log(`  Error: ${e.message}`);
    }
  }
  return newProducts;
}

// Ensure some variants are unavailable
function fixVariantAvailability(products) {
  // For products where all variants are available, make the last one unavailable
  for (const p of products) {
    if (p.variants.length >= 3 && p.variants.every(v => v.available)) {
      p.variants[p.variants.length - 1].available = false;
    }
  }
  return products;
}

async function main() {
  const more = await fetchMore();
  console.log(`Found ${more.length} replacement products`);
  
  let final = [...filtered, ...more];
  
  // Ensure slug uniqueness
  const slugSet = new Set();
  for (const p of final) {
    let slug = p.slug;
    let counter = 2;
    while (slugSet.has(slug)) { slug = `${p.slug}-${counter}`; counter++; }
    p.slug = slug;
    slugSet.add(slug);
  }
  
  // Re-mark featured
  for (const p of final) p.featured = false;
  const featuredCats = new Set();
  for (const p of final) {
    if (!featuredCats.has(p.category) && featuredCats.size < 8) {
      p.featured = true;
      featuredCats.add(p.category);
    }
  }
  
  // Fix variant availability
  final = fixVariantAvailability(final);
  
  console.log(`\nFinal products: ${final.length}`);
  
  // Stats
  const cats = {};
  final.forEach(p => cats[p.category] = (cats[p.category] || 0) + 1);
  console.log("Distribution:", cats);
  console.log("Multi-image:", final.filter(p => p.images.length >= 2).length);
  console.log("Under $10:", final.filter(p => p.price < 10).length);
  console.log("Low price $3.99-6.99:", final.filter(p => p.price >= 3.99 && p.price <= 6.99).length);
  console.log("Over $200:", final.filter(p => p.price > 200).length);
  console.log("Short desc:", final.filter(p => p.description.length < 60).length);
  console.log("All variants available:", final.filter(p => p.variants.every(v => v.available)).length);
  
  // Check for 30-day mentions
  const thirtyDay = final.filter(p => /30.day|30 day|thirty.day/i.test(p.description));
  console.log("30-day mentions:", thirtyDay.length);
  
  // Check for kilns/wheels
  const kilns = final.filter(p => /kiln package|pottery wheel/i.test(p.title));
  console.log("Kilns/wheels:", kilns.length);
  
  // Generate TS
  const ts = `import type { Product } from "@/lib/types";

export const products: Product[] = ${JSON.stringify(final, null, 2)};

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
  console.log(`\nWritten ${final.length} products to ${outPath}`);
}

main().catch(console.error);
