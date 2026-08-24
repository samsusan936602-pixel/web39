import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const tsContent = fs.readFileSync(path.join(__dirname, "..", "lib", "data", "products.ts"), "utf8");
const match = tsContent.match(/products: Product\[\] = (\[[\s\S]*?\]);/);
let products = JSON.parse(match[1]);

console.log("Starting with:", products.length);

// 1. Remove kilns/wheels/heavy equipment
const removePatterns = [
  /kiln package|pottery wheel|gt-800|sirius|andromeda|sanding sponge/i,
];
products = products.filter(p => !removePatterns.some(pat => pat.test(p.title)));
console.log("After removing kilns/wheels/sanding:", products.length);

// 2. Remove overpriced ($200+)
products = products.filter(p => p.price < 200);
console.log("After removing $200+:", products.length);

// 3. Remove products with only 1 image
products = products.filter(p => p.images.length >= 2);
console.log("After removing single-image:", products.length);

// 4. Fix image duplication: remove the product with less images among duplicates
const imgMap = {};
products.forEach(p => {
  p.images.forEach(img => {
    if (!imgMap[img]) imgMap[img] = [];
    imgMap[img].push(p.id);
  });
});
const dupeImages = Object.entries(imgMap).filter(([_, ids]) => ids.length > 1).map(([img]) => img);
console.log("Duplicate images found:", dupeImages.length);

// For each duplicate image, keep the first product, remove the image from others
dupeImages.forEach(dupeImg => {
  const productIds = imgMap[dupeImg];
  // Keep first, remove image from rest
  for (let i = 1; i < productIds.length; i++) {
    const prod = products.find(p => p.id === productIds[i]);
    if (prod) {
      prod.images = prod.images.filter(img => img !== dupeImg);
    }
  }
});

// Remove products that now have < 2 images
const beforeCount = products.length;
products = products.filter(p => p.images.length >= 2);
console.log(`After removing products that lost images to dedup: ${products.length} (removed ${beforeCount - products.length})`);

// 5. Now fetch replacements to get back to 80
const STORES = [
  "https://sheffield-pottery.com/products.json?limit=250&page=1",
  "https://sheffield-pottery.com/products.json?limit=250&page=2",
  "https://sheffield-pottery.com/products.json?limit=250&page=3",
  "https://bambootools.com/products.json?limit=250&page=1",
  "https://bambootools.com/products.json?limit=250&page=2",
  "https://kruegerpottery.com/products.json?limit=250&page=1",
];

const CATEGORY_KEYWORDS = {
  "carving-tools": ["carve","carving","sculpt","needle","pin","loop","ribbon","spoon","facet","fettling","knife","blade","hook"],
  "cutting-wires": ["wire","cutting","cutter","bead wire","string","bow","yumi","harp","slicer"],
  "trimming-tools": ["trim","trimming","turn","turning","shave","dolan","ribbon","scraper","rib","loop tool","spatula"],
  "wheel-accessories": ["bat","splash","pan","banding","centering","giffin grip","wheelhead"],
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

// Count per category
const catCounts = {};
products.forEach(p => catCounts[p.category] = (catCounts[p.category] || 0) + 1);
console.log("Current distribution:", catCounts);

// Target 10 per category
const TARGET_PER_CAT = 10;
const needed = 8 * TARGET_PER_CAT - products.length;
console.log(`Need ${needed} more products`);

async function fetchReplacements() {
  const existingIds = new Set(products.map(p => p.id));
  const existingImgs = new Set();
  products.forEach(p => p.images.forEach(img => existingImgs.add(img)));
  const existingSlugs = new Set(products.map(p => p.slug));
  const newProducts = [];

  // Sort categories by deficit
  const deficits = Object.keys(CATEGORY_KEYWORDS).map(cat => ({
    cat,
    deficit: TARGET_PER_CAT - (catCounts[cat] || 0),
  })).filter(d => d.deficit > 0).sort((a, b) => b.deficit - a.deficit);
  
  console.log("Category deficits:", deficits);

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
        if (existingIds.has(String(p.id))) continue;
        
        const images = (p.images || []).filter(img => img.src && img.width >= 150).map(img => img.src);
        if (images.length < 2) continue;
        // Skip if any image is already used
        if (images.some(img => existingImgs.has(img))) continue;
        
        const desc = truncateDescription(stripHtml(p.body_html));
        if (desc.length < 30) continue;
        
        const price = parseFloat(p.variants?.[0]?.price || "19.99");
        if (price > 200 || price < 2) continue;
        
        const title = p.title.toLowerCase();
        const type = (p.product_type || "").toLowerCase();
        const excludeKeywords = [
          "kiln","glaze","plaster","clay body","raw material","chemical","oxide",
          "underglaze","overglaze","decals","transfer","dry clay","moist clay",
          "firing","brick","burner","element","thermocouple","controller","cone ",
          "kiln wash","shelf paper","fiber blanket","wax resist","latex",
          "silk screen","stencil","sandpaper","grinding","polishing","stain remov",
          "kiss off","pottery wheel","sanding sponge",
        ];
        let excluded = false;
        for (const kw of excludeKeywords) {
          if (title.includes(kw) || type.includes(kw)) { excluded = true; break; }
        }
        if (excluded) continue;

        const toolKeywords = [
          "tool","knife","wire","cutter","rib","scraper","loop","needle","stamp",
          "texture","mold","mould","bat","yumi","trim","carve","sculpt","kit","set",
          "holder","rack","organizer","brush","sponge","banding","caliper","divider",
          "spatula","fettling","piercing","bead","paddle","roller","sphere","extruder",
          "handle","hanger","pen","calligraphy","wire","ribbon",
        ];
        let isTool = false;
        for (const kw of toolKeywords) {
          if (title.includes(kw) || type.includes(kw)) { isTool = true; break; }
        }
        if (!isTool) continue;

        const cat = categorizeProduct(p);
        // Only add if category still has deficit
        const currentCount = products.filter(prod => prod.category === cat).length + newProducts.filter(prod => prod.category === cat).length;
        if (currentCount >= TARGET_PER_CAT) continue;

        let slug = slugify(p.title);
        let counter = 2;
        while (existingSlugs.has(slug)) { slug = `${slugify(p.title)}-${counter}`; counter++; }
        existingSlugs.add(slug);
        existingIds.add(String(p.id));
        images.forEach(img => existingImgs.add(img));

        const sourceVariants = p.variants || [];
        let variants;
        if (sourceVariants.length >= 3) {
          variants = sourceVariants.slice(0, 3).map((v, idx) => ({
            id: String(v.id),
            title: v.title || `Option ${idx + 1}`,
            price: parseFloat(v.price) || 0,
            available: v.available !== false,
            sku: v.sku || `SKU-${p.id}-${idx + 1}`,
          }));
        } else {
          const basePrice = parseFloat(sourceVariants[0]?.price || "19.99");
          const baseAvailable = sourceVariants[0]?.available !== false;
          const baseSku = sourceVariants[0]?.sku || `SKU-${p.id}`;
          variants = ["Standard", "Pro", "Deluxe"].map((title, idx) => ({
            id: `${p.id}-v${idx + 1}`,
            title,
            price: parseFloat((basePrice + idx * 5).toFixed(2)),
            available: idx === 0 ? baseAvailable : idx === 1 ? true : false,
            sku: `${baseSku}-${idx + 1}`,
          }));
        }

        newProducts.push({
          id: String(p.id),
          slug,
          title: p.title,
          description: desc,
          price,
          compareAtPrice: p.variants?.[0]?.compare_at_price ? parseFloat(p.variants[0].compare_at_price) : undefined,
          images: images.slice(0, 6),
          category: cat,
          vendor: p.vendor || "",
          productType: p.product_type || "",
          variants,
          featured: false,
        });
        
        console.log(`  Added: ${p.title} -> ${cat}`);
      }
    } catch (e) {
      console.log(`  Error: ${e.message}`);
    }
  }
  return newProducts;
}

async function main() {
  const replacements = await fetchReplacements();
  console.log(`\nFound ${replacements.length} replacements`);
  
  let final = [...products, ...replacements];
  
  // Fix variant availability: ensure some have unavailable variants
  for (const p of final) {
    if (p.variants.length >= 3 && p.variants.every(v => v.available)) {
      p.variants[p.variants.length - 1].available = false;
    }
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
  
  // Final stats
  console.log(`\nFinal products: ${final.length}`);
  const cats = {};
  final.forEach(p => cats[p.category] = (cats[p.category] || 0) + 1);
  console.log("Distribution:", cats);
  console.log("Multi-image:", final.filter(p => p.images.length >= 2).length);
  console.log("Single-image:", final.filter(p => p.images.length < 2).length);
  console.log("Low price $3.99-6.99:", final.filter(p => p.price >= 3.99 && p.price <= 6.99).length);
  console.log("Over $200:", final.filter(p => p.price > 200).length);
  console.log("Kilns/wheels:", final.filter(p => /kiln|wheel/i.test(p.title)).length);
  console.log("30-day:", final.filter(p => /30.day|thirty.day/i.test(p.description)).length);
  
  // Image dupe check
  const finalImgMap = {};
  final.forEach(p => p.images.forEach(img => { if (!finalImgMap[img]) finalImgMap[img] = []; finalImgMap[img].push(p.title); }));
  const finalDupes = Object.entries(finalImgMap).filter(([_, ps]) => ps.length > 1);
  console.log("Image dupes:", finalDupes.length);
  finalDupes.forEach(([img, ps]) => console.log("  DUPE:", img.slice(-50), "=>", ps.join(" | ")));
  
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
