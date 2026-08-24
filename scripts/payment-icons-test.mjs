import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(
  new URL("../components/payment/PaymentIcons.tsx", import.meta.url),
  "utf8",
);
const [header, checkout, home] = await Promise.all([
  readFile(new URL("../components/layout/Header.tsx", import.meta.url), "utf8"),
  readFile(new URL("../app/checkout/page.tsx", import.meta.url), "utf8"),
  readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
]);

assert.match(source, /function PaymentBadge/, "payment methods should share one badge shell");
assert.match(source, /aria-label=\{label\}/, "each payment mark needs an accessible label");
assert.match(source, /w-\[52px\]/, "payment badges should use one consistent width");
assert.match(source, /border-\[#D9D0C2\]/, "payment badges should use the warm neutral border");
assert.match(source, /src=\{src\}/, "payment badges should render the local SVG asset");
assert.match(source, /\/images\/payment\/visa\.svg/, "Visa should be a local SVG asset");
assert.doesNotMatch(
  source,
  /<text[\s>]/,
  "payment badges should not use improvised text wordmarks",
);
assert.equal(
  (source.match(/label: "/g) ?? []).length,
  7,
  "the full set of seven payment methods should use local SVG assets",
);
assert.match(header, /href="\/auth\/login"/, "the header should provide a sign-in route");
assert.match(
  checkout,
  /\["Contact", "Shipping", "Payment", "Review"\]/,
  "checkout should expose a dedicated payment step",
);
assert.match(
  checkout,
  /cardNumber\.replace\(\/\\D\/g, ""\)\.slice\(-4\)/,
  "the review step should only show the final four digits of a card",
);
assert.match(
  checkout,
  /scrollIntoView\(\{ behavior: "smooth", block: "start" \}\)/,
  "a changed checkout step should return the form to its visible start",
);
assert.match(
  checkout,
  /scroll-mt-24/,
  "the checkout form should leave room for the sticky header when scrolling",
);
assert.doesNotMatch(
  home,
  /<PaymentIcons\s*\/>/,
  "the homepage newsletter should not duplicate payment marks",
);

console.log("Payment badge source checks passed.");
