import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Warranty Policy",
  description: "Kiln & Hand's warranty policy covering electronics and non-electronics, what's covered, and claim process.",
};

export default function WarrantyPolicyPage() {
  return (
    <div className="bg-cream min-h-screen">
      <div className="bg-ink py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-cream">Warranty Policy</h1>
          <p className="text-cream/70 mt-2">Last updated: January 2026</p>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Warranty Overview</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            {siteConfig.company.legalName} stands behind the quality of our products. We offer the
            following warranty coverage:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li><strong className="text-ink">Electronic tools and accessories:</strong> {siteConfig.warranty.electronics} warranty from the date of purchase</li>
            <li><strong className="text-ink">Non-electronic tools:</strong> {siteConfig.warranty.nonElectronics} warranty from the date of purchase</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">What Is Covered</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            This warranty covers defects in materials and workmanship under normal use. If a product
            proves to be defective within the warranty period, we will repair or replace it at no
            cost to you. Covered issues include:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Manufacturing defects in materials</li>
            <li>Defects in workmanship</li>
            <li>Malfunctioning electronic components</li>
            <li>Structural failures under normal use</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">What Is Not Covered</h2>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Damage caused by misuse, abuse, or improper care</li>
            <li>Normal wear and tear</li>
            <li>Damage from modifications or unauthorized repairs</li>
            <li>Damage from accidents, drops, or impacts</li>
            <li>Damage from improper storage or exposure to extreme conditions</li>
            <li>Products purchased from unauthorized sellers or third-party resellers</li>
            <li>Consumable parts such as cutting wires or blades that naturally wear over time</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Warranty Claim Process</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            To file a warranty claim, follow these steps:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>
              <strong className="text-ink">Step 1: Contact Us</strong> — Email {siteConfig.email} with
              your order number, product name, and a description of the defect.
            </li>
            <li>
              <strong className="text-ink">Step 2: Provide Proof of Purchase</strong> — Include a
              copy of your receipt or order confirmation to verify the purchase date and warranty
              eligibility.
            </li>
            <li>
              <strong className="text-ink">Step 3: Send Photos</strong> — Provide clear photos of
              the defect to help us assess the issue.
            </li>
            <li>
              <strong className="text-ink">Step 4: Return the Product</strong> — If requested, ship
              the defective product to the address we provide. We will cover shipping costs for
              approved warranty claims.
            </li>
            <li>
              <strong className="text-ink">Step 5: Repair or Replacement</strong> — Once we receive
              and inspect the product, we will repair or replace it and ship it back to you at no
              cost.
            </li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Refunds Under Warranty</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If a product cannot be repaired or replaced, we may issue a refund for the purchase
            price. This decision is at the discretion of {siteConfig.name}.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Contact Us</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If you have any questions about our warranty policy, please contact us at{" "}
            {siteConfig.email}.
          </p>
        </div>
      </div>
    </div>
  );
}
