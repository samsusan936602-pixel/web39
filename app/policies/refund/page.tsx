import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Kiln & Hand's refund policy including processing times, payment methods, and partial refunds.",
};

export default function RefundPolicyPage() {
  return (
    <div className="bg-cream min-h-screen">
      <div className="bg-ink py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-cream">Refund Policy</h1>
          <p className="text-cream/70 mt-2">Last updated: January 2026</p>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Refund Eligibility</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Refunds are issued for returns that meet the conditions outlined in our Returns
            Policy. Items must be returned within {siteConfig.returns.windowDays} days of delivery,
            unused, and in their original packaging. Once we receive and inspect your returned
            item, we will notify you of the approval or rejection of your refund.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Refund Process</h2>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Your return is received and inspected by our team</li>
            <li>We notify you via email of the approval or rejection of your refund</li>
            <li>If approved, the refund is processed to your original payment method</li>
            <li>Refunds typically take 5-10 business days to appear on your account, depending on your bank or card issuer</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Original Payment Method</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            All refunds are issued to the original payment method used for the purchase. For
            example, if you paid with a credit card, the refund will be credited back to the same
            card. We are unable to refund to a different payment method.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Partial Refunds</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            In certain situations, partial refunds may be issued:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Items returned with minor wear or without original packaging</li>
            <li>Items missing accessories or components that were included with the original order</li>
            <li>Orders where only some items are being returned</li>
          </ul>
          <p className="text-ink-muted leading-relaxed mb-4">
            The decision to issue a partial refund is at the discretion of {siteConfig.name} based
            on the condition of the returned item(s).
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Shipping Costs</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Original shipping charges are non-refundable unless the return is due to our error or
            a defective product. Return shipping costs are the responsibility of the customer
            unless the return is due to our error or a defective product.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Late or Missing Refunds</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If you have not received your refund after 10 business days, please take the following
            steps:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Check your bank account or credit card statement</li>
            <li>Contact your bank or credit card company — processing times may vary</li>
            <li>Contact us at {siteConfig.email} and we will investigate the status of your refund</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Order Cancellations</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If you wish to cancel your order, please contact us as soon as possible. Orders that
            have not yet shipped can be cancelled for a full refund. Once an order has shipped, it
            must be processed as a return according to our Returns Policy.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Contact Us</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If you have any questions about our refund policy, please contact us at{" "}
            {siteConfig.email}.
          </p>
        </div>
      </div>
    </div>
  );
}
