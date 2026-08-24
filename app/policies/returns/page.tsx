import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Returns Policy",
  description: "Kiln & Hand's 7-day return policy including conditions, non-returnable items, and return process.",
};

export default function ReturnsPolicyPage() {
  return (
    <div className="bg-cream min-h-screen">
      <div className="bg-ink py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-cream">Returns Policy</h1>
          <p className="text-cream/70 mt-2">Last updated: January 2026</p>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Return Window</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We want you to love your tools. If you&apos;re not completely satisfied with your
            purchase, you may return eligible items within {siteConfig.returns.windowDays} days of
            delivery for a full refund. Items must be returned in their original condition,
            unused, and in their original packaging.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Conditions for Return</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            To be eligible for a return, your item must meet the following conditions:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>The item is unused and in its original condition</li>
            <li>The item is in its original packaging</li>
            <li>The return is requested within {siteConfig.returns.windowDays} days of delivery</li>
            <li>You provide a proof of purchase (order number or receipt)</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Non-Returnable Items</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Certain items cannot be returned:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Clearance and final sale items</li>
            <li>Personalized or custom-engraved items</li>
            <li>Items that have been used, modified, or damaged by the customer</li>
            <li>Gift cards</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Return Process</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Follow these steps to initiate a return:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>
              <strong className="text-ink">Step 1: Contact Us</strong> — Email{" "}
              {siteConfig.email} with your order number and the reason for your return within{" "}
              {siteConfig.returns.windowDays} days of delivery.
            </li>
            <li>
              <strong className="text-ink">Step 2: Receive Authorization</strong> — We will review
              your request and, if approved, send you a Return Authorization (RA) number and
              return shipping instructions.
            </li>
            <li>
              <strong className="text-ink">Step 3: Package Your Return</strong> — Securely pack
              the item(s) in their original packaging. Include the RA number on the outside of the
              package.
            </li>
            <li>
              <strong className="text-ink">Step 4: Ship the Return</strong> — Ship the package to
              the address provided in your return instructions. Customers are responsible for
              return shipping costs unless the return is due to our error or a defective product.
            </li>
            <li>
              <strong className="text-ink">Step 5: Refund Processing</strong> — Once we receive and
              inspect your return, we will process your refund within 3-5 business days.
            </li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Damaged or Defective Items</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If you receive a damaged or defective item, please contact us within 7 days of
            delivery at {siteConfig.email}. Include your order number, a description of the issue,
            and photos if possible. We will arrange a replacement or refund at no cost to you.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Exchanges</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We do not offer direct exchanges. If you would like a different item, please return
            the original item following the return process above and place a new order for the
            desired item.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Contact Us</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If you have any questions about our returns policy, please contact us at{" "}
            {siteConfig.email}.
          </p>
        </div>
      </div>
    </div>
  );
}
