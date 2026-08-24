import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "Learn about Kiln & Hand's shipping policy including processing times, delivery estimates, and rates.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="bg-cream min-h-screen">
      <div className="bg-ink py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-cream">Shipping Policy</h1>
          <p className="text-cream/70 mt-2">Last updated: January 2026</p>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Order Processing</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Orders are processed within {siteConfig.shipping.processingDays}. Orders placed on
            weekends or holidays will be processed on the next business day. You will receive a
            confirmation email with tracking information once your order has shipped.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Domestic Shipping</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We ship to all 50 United States. Estimated delivery time is{" "}
            {siteConfig.shipping.deliveryDays} after your order has been processed.
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Flat rate shipping: ${siteConfig.shipping.flatRate} on all orders</li>
            <li>Free shipping on orders over ${siteConfig.shipping.freeThreshold}</li>
            <li>Delivery timeframe: {siteConfig.shipping.deliveryDays}</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">International Shipping</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            At this time, {siteConfig.name} ships within the United States only. We are working to
            expand our shipping capabilities to serve international customers in the future. Please
            check back for updates.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Order Tracking</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Once your order ships, you will receive an email containing a tracking number. You can
            use this number to track your package through the carrier&apos;s website. Please allow
            up to 24 hours for tracking information to become available after receiving your
            shipping confirmation.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Shipping Delays</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            While we strive to meet delivery estimates, {siteConfig.name} is not responsible for
            shipping delays caused by the carrier, weather, holidays, or other circumstances beyond
            our control. If your package is significantly delayed, please contact us at{" "}
            {siteConfig.email} and we will assist you.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Lost or Damaged Packages</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If your package arrives damaged or is lost in transit, please contact us within 7 days
            of the expected delivery date at {siteConfig.email}. Include your order number and a
            description of the issue (photos of damaged items are helpful). We will work with the
            carrier to resolve the issue and ensure you receive your order.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">P.O. Boxes & APO/FPO Addresses</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We ship to P.O. Boxes and APO/FPO addresses via USPS. Please ensure the correct
            address format is used when placing your order.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Contact Us</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If you have any questions about our shipping policy, please contact us at{" "}
            {siteConfig.email}.
          </p>
        </div>
      </div>
    </div>
  );
}
