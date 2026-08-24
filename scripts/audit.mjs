import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const c = fs.readFileSync(path.join(__dirname, "..", "lib", "data", "products.ts"), "utf8");
const m = c.match(/products: Product\[\] = (\[[\s\S]*?\]);/);
const arr = JSON.parse(m[1]);

console.log("=== HIGH PRICE PRODUCTS (>200) ===");
arr.filter(p => p.price > 200).forEach(p => console.log(p.title, "| $" + p.price, "| " + p.category, "| " + p.vendor, "| imgs:" + p.images.length));

console.log("\n=== KILN/FURNACE/HEAVY EQUIPMENT ===");
arr.filter(p => /kiln|furnace|wheel|pug|mill|slab roller|extruder|bat system/i.test(p.title)).forEach(p => console.log(p.title, "| $" + p.price, "| " + p.category));

console.log("\n=== NON-TOOL ITEMS (check) ===");
arr.filter(p => /stain remov|kiss off|sponge|sandpaper|sanding/i.test(p.title)).forEach(p => console.log(p.title, "| $" + p.price, "| " + p.category));

console.log("\n=== PRICE RANGE ===");
const prices = arr.map(p => p.price).sort((a, b) => a - b);
console.log("Min:", prices[0], "Max:", prices[prices.length - 1], "Median:", prices[Math.floor(prices.length / 2)]);
console.log("Under 10:", arr.filter(p => p.price < 10).length);
console.log("10-50:", arr.filter(p => p.price >= 10 && p.price < 50).length);
console.log("50-100:", arr.filter(p => p.price >= 50 && p.price < 100).length);
console.log("Over 100:", arr.filter(p => p.price >= 100).length);

console.log("\n=== DESCRIPTION LENGTH CHECK ===");
arr.filter(p => p.description.length < 60).forEach(p => console.log("SHORT:", p.title, "| desc:", p.description.slice(0, 80)));

console.log("\n=== VARIANTS CHECK ===");
arr.filter(p => p.variants.length < 3).forEach(p => console.log("FEW VARIANTS:", p.title, p.variants.length));
const allAvail = arr.filter(p => p.variants.every(v => v.available));
console.log("All variants available:", allAvail.length, "(should have some with unavailable)");

console.log("\n=== 30-DAY MENTION CHECK ===");
arr.forEach(p => {
  if (/30.day|30 day|thirty.day/i.test(p.description)) console.log("30-DAY FOUND:", p.title);
});

console.log("\n=== IMAGE REUSE CHECK ===");
const imgMap = {};
arr.forEach(p => p.images.forEach(img => { if (!imgMap[img]) imgMap[img] = []; imgMap[img].push(p.title); }));
const dupes = Object.entries(imgMap).filter(([_, ps]) => ps.length > 1);
console.log("Duplicate images:", dupes.length);
dupes.slice(0, 5).forEach(([img, ps]) => console.log("  DUPE:", img.slice(-50), "=>", ps.join(" | ")));

console.log("\n=== PRODUCTS WITH 1 IMAGE ===");
arr.filter(p => p.images.length < 2).forEach(p => console.log("  ", p.title, "-", p.images.length, "imgs"));

console.log("\n=== CATEGORY DISTRIBUTION ===");
const cats = {};
arr.forEach(p => cats[p.category] = (cats[p.category] || 0) + 1);
console.log(cats);

console.log("\n=== LOCAL IMAGE CHECK ===");
const remoteImages = arr.flatMap((p) => p.images).filter((image) => /^https?:\/\//.test(image));
const missingLocalImages = arr
  .flatMap((p) => p.images)
  .filter((image) => image.startsWith("/"))
  .filter((image) => !fs.existsSync(path.join(__dirname, "..", "public", image)));
console.log("Remote images:", remoteImages.length);
console.log("Missing local images:", missingLocalImages.length);
remoteImages.forEach((image) => console.log("  REMOTE:", image));
missingLocalImages.forEach((image) => console.log("  MISSING:", image));

if (remoteImages.length > 0 || missingLocalImages.length > 0) {
  process.exitCode = 1;
}
