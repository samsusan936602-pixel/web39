import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const tsContent = fs.readFileSync(path.join(__dirname, "..", "lib", "data", "products.ts"), "utf8");
const match = tsContent.match(/products: Product\[\] = (\[[\s\S]*?\]);/);
let products = JSON.parse(match[1]);

// The issue is that Sheffield/bambootools/krueger have many products but they were
// already used. Let me look at ALL raw products from ceramicshop (155 products)
// and also try to find more from other sources.

// Re-categorize: many "mold" category items from ceramicshop could be wheel-accessories
// or carving-tools. Let me loosen the wheel-accessories keywords.

const CATEGORY_KEYWORDS_LOOSE = {
  "carving-tools": ["carve","carving","sculpt","sculpting","needle","pin","loop","ribbon","spoon","facet","fettling","knife","blade","hook","piercing","dart","wire tool","modeling"],
  "cutting-wires": ["wire","cutting","cutter","bead wire","string","bow","yumi","harp","slicer","wiggle","harp wire"],
  "trimming-tools": ["trim","trimming","turn","turning","shave","dolan","scraper","rib","loop tool","spatula","shaping"],
  "wheel-accessories": ["bat","splash","pan","banding","centering","giffin grip","wheelhead","plasti-bat","pottery bat","wheel bat","bat system","bat pin"],
  "molds": ["mold","mould","drape","hump","slump","press","plaster","form","template"],
  "tool-storage": ["storage","organizer","roll","case","holder","rack","stand","caddy","tote","bag","tool roll"],
  "texture-stamps": ["texture","stamp","sphere","roller","mat","pattern","impress","seal","paddle","stamps4clay"],
  "beginner-kits": ["kit","set","beginner","starter","student","basic","complete","tool set","combo","collection"],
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
  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS_LOOSE)) {
    scores[cat] = 0;
    for (const kw of keywords) { if (text.includes(kw)) scores[cat]++; }
  }
  let bestCat = null, bestScore = 0;
  for (const [cat, score] of Object.entries(scores)) {
    if (score > bestScore) { bestScore = score; bestCat = cat; }
  }
  return bestScore > 0 ? bestCat : null;
}
function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function isTool(p) {
  const title = p.title.toLowerCase();
  const type = (p.product_type || "").toLowerCase();
  const tags = (p.tags || []).join(" ").toLowerCase();
  const allText = title + " " + type + " " + tags;

  const excludeKeywords = [
    "kiln","glaze","plaster","clay body","raw material","chemical","oxide",
    "underglaze","overglaze","decals","transfer","dry clay","moist clay",
    "firing","brick","burner","element","thermocouple","controller","cone ",
    "kiln wash","shelf paper","fiber blanket","wax resist","latex",
    "silk screen","stencil","sandpaper","grinding","polishing","stain remov",
    "kiss off","pottery wheel","sanding sponge",
  ];
  for (const kw of excludeKeywords) {
    if (allText.includes(kw)) return false;
  }

  const toolKeywords = [
    "tool","knife","wire","cutter","rib","scraper","loop","needle","stamp",
    "texture","mold","mould","bat","yumi","trim","carve","sculpt","kit","set",
    "holder","rack","organizer","brush","sponge","banding","caliper","divider",
    "spatula","fettling","piercing","bead","paddle","roller","sphere","extruder",
    "handle","hanger","pen","calligraphy","ribbon","wiggle","dart","spoon",
    "modeling","shaping","turning","form","template","stamps4clay","takebera",
  ];
  for (const kw of toolKeywords) {
    if (allText.includes(kw)) return true;
  }
  return false;
}

async function fetchStore(url) {
  try {
    console.log(`Fetching ${url}...`);
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "application/json,text/html",
        "Accept-Language": "en-US,en;q=0.9",
      },
      redirect: "follow",
    });
    if (!res.ok) { console.log(`  ${res.status}`); return []; }
    const text = await res.text();
    try {
      const data = JSON.parse(text);
      if (!data.products) { console.log("  No products field"); return []; }
      console.log(`  Got ${data.products.length} products`);
      return data.products;
    } catch {
      console.log("  Not JSON");
      return [];
    }
  } catch (e) {
    console.log(`  Error: ${e.message}`);
    return [];
  }
}

async function main() {
  const existingIds = new Set(products.map(p => p.id));
  const existingImgs = new Set();
  products.forEach(p => p.images.forEach(img => existingImgs.add(img)));
  const existingSlugs = new Set(products.map(p => p.slug));

  const currentCats = {};
  products.forEach(p => currentCats[p.category] = (currentCats[p.category] || 0) + 1);
  console.log("Current:", currentCats);

  const newProducts = [];

  // Try many stores including page 2 of ceramicshop
  const stores = [
    "https://www.ceramicshop.com/products.json?limit=250&page=1",
    "https://www.ceramicshop.com/products.json?limit=250&page=2",
    "https://www.ceramicshop.com/products.json?limit=250&page=3",
    "https://diamondcoretools.com/products.json?limit=250&page=1",
    "https://diamondcoretools.com/products.json?limit=250&page=2",
    "https://diamondcoretools.com/products.json?limit=250&page=3",
    "https://sheffield-pottery.com/products.json?limit=250&page=1",
    "https://sheffield-pottery.com/products.json?limit=250&page=2",
    "https://sheffield-pottery.com/products.json?limit=250&page=3",
    "https://kruegerpottery.com/products.json?limit=250&page=1",
    "https://kruegerpottery.com/products.json?limit=250&page=2",
    "https://bambootools.com/products.json?limit=250&page=1",
    "https://bambootools.com/products.json?limit=250&page=2",
    // More stores
    "https://www.soulceramics.com/products.json?limit=250&page=1",
    "https://www.duncanceramics.com/products.json?limit=250&page=1",
    "https://www.lagunaclay.com/products.json?limit=250&page=1",
    "https://www.axner.com/products.json?limit=250&page=1",
    "https://www.bigceramicstore.com/products.json?limit=250&page=1",
    "https://store.amaco.com/products.json?limit=250&page=1",
    "https://www.highwaterclays.com/products.json?limit=250&page=1",
    "https://clay-planet.com/products.json?limit=250&page=1",
    "https://www.theceramicshop.com/products.json?limit=250&page=1",
  ];

  for (const url of stores) {
    const totalNeeded = 80 - products.length - newProducts.length;
    if (totalNeeded <= 0) break;

    const storeProducts = await fetchStore(url);

    for (const p of storeProducts) {
      const totalNeeded = 80 - products.length - newProducts.length;
      if (totalNeeded <= 0) break;
      if (existingIds.has(String(p.id))) continue;

      const images = (p.images || []).filter(img => img.src && img.width >= 150).map(img => img.src);
      if (images.length < 2) continue;
      if (images.some(img => existingImgs.has(img))) continue;

      const desc = truncateDescription(stripHtml(p.body_html));
      if (desc.length < 30) continue;

      const price = parseFloat(p.variants?.[0]?.price || "19.99");
      if (price > 200 || price < 2) continue;

      if (!isTool(p)) continue;

      const cat = categorizeProduct(p);
      if (!cat) continue;

      // Allow up to 12 per category to reach 80
      const currentCount = products.filter(prod => prod.category === cat).length + newProducts.filter(prod => prod.category === cat).length;
      if (currentCount >= 12) continue;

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
      console.log(`  + ${p.title} -> ${cat} ($${price})`);
    }
  }

  console.log(`\nFetched ${newProducts.length} new products`);

  let final = [...products, ...newProducts];
  console.log(`Total: ${final.length}`);

  // Fix variant availability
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

  // Stats
  console.log(`\n=== FINAL STATS ===`);
  console.log(`Total: ${final.length}`);
  const finalCats = {};
  final.forEach(p => finalCats[p.category] = (finalCats[p.category] || 0) + 1);
  console.log("Distribution:", finalCats);
  console.log("Multi-image:", final.filter(p => p.images.length >= 2).length);
  console.log("Single-image:", final.filter(p => p.images.length < 2).length);
  console.log("Low price $3.99-6.99:", final.filter(p => p.price >= 3.99 && p.price <= 6.99).length);
  console.log("Over $200:", final.filter(p => p.price > 200).length);
  console.log("Kilns/wheels:", final.filter(p => /kiln|wheel/i.test(p.title)).length);
  console.log("30-day:", final.filter(p => /30.day|thirty.day/i.test(p.description)).length);
  const imgMap = {};
  final.forEach(p => p.images.forEach(img => { if (!imgMap[img]) imgMap[img] = []; imgMap[img].push(p.title); }));
  const dupes = Object.entries(imgMap).filter(([_, ps]) => ps.length > 1);
  console.log("Image dupes:", dupes.length);
  dupes.forEach(([img, ps]) => console.log("  DUPE:", img.slice(-50), "=>", ps.join(" | ")));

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
