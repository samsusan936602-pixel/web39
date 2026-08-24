import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(
  new URL("../lib/data/products.ts", import.meta.url),
  "utf8",
);
const match = source.match(/products: Product\[\] = (\[[\s\S]*?\]);/);
assert.ok(match, "products data should be readable");

const products = JSON.parse(match[1]);
const slugs = [
  "bargain-bin-foot-template-for-octagon-drape-mold",
  "bargain-bin-foot-template-for-hexagon-drape-mold",
  "bargain-bin-foot-template-for-pentagon-drape-mold",
  "bargain-bin-foot-template-for-square-drape-mold",
];
const primaryImages = slugs.map((slug) => products.find((product) => product.slug === slug)?.images[0]);

assert.deepEqual(
  primaryImages,
  [
    "/images/products/4jvmhn.jpg",
    "/images/products/z15dm0.png",
    "/images/products/uf5pin.png",
    "/images/products/t97qo1.png",
  ],
  "the drape-foot-template series should lead with four visually distinct source images",
);

console.log("Catalog visual-diversity checks passed.");
