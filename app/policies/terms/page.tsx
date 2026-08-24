import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Kiln & Hand's Terms of Service including arbitration, governing law, liability, and account terms.",
};

export default function TermsOfServicePage() {
  return (
    <div className="bg-cream min-h-screen">
      <div className="bg-ink py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-cream">Terms of Service</h1>
          <p className="text-cream/70 mt-2">Last updated: January 2026</p>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Agreement to Terms</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            These Terms of Service (&ldquo;Terms&rdquo;) govern your use of {siteConfig.url} and
            any purchases made through {siteConfig.name}. By accessing or using our website, you
            agree to be bound by these Terms. If you do not agree to these Terms, please do not use
            our website.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Account Terms</h2>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>You must be at least 18 years old to create an account and make purchases</li>
            <li>You are responsible for maintaining the confidentiality of your account credentials</li>
            <li>You are responsible for all activities that occur under your account</li>
            <li>You must provide accurate and complete information when creating an account</li>
            <li>You may not use your account for any unlawful or fraudulent activities</li>
            <li>We reserve the right to suspend or terminate accounts that violate these Terms</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Product Descriptions</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We strive to display our products as accurately as possible. However, we cannot
            guarantee that the colors, dimensions, or other characteristics of products as they
            appear on our website will be exactly the same as the physical product. Product images
            are for illustrative purposes and may differ slightly from the actual item. We reserve
            the right to correct errors in product descriptions and pricing at any time without
            notice.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Pricing</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            All prices are listed in U.S. dollars and are subject to change without notice. We
            reserve the right to modify or discontinue products at any time. Orders are subject to
            acceptance and availability. If we are unable to fulfill an order due to pricing errors
            or product unavailability, we will notify you and offer a refund or alternative.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Intellectual Property</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            All content on this website, including text, graphics, logos, images, and software, is
            the property of {siteConfig.company.legalName} or its licensors and is protected by
            U.S. and international copyright and trademark laws. You may not reproduce, distribute,
            or create derivative works from any content on this website without our prior written
            consent.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Limitation of Liability</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            To the fullest extent permitted by law, {siteConfig.company.legalName} shall not be
            liable for any indirect, incidental, special, consequential, or punitive damages,
            including loss of profits, data, or goodwill, arising out of or related to your use of
            our website or products. Our total liability for any claim arising from your use of our
            website or products shall not exceed the amount you paid for the product(s) giving rise
            to the claim.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Arbitration Agreement</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Any dispute, claim, or controversy arising out of or relating to these Terms or your use
            of our website or products shall be resolved by binding arbitration administered by JAMS
            in accordance with its Streamlined Arbitration Rules and Procedures, except as otherwise
            provided in this section. The arbitration shall be conducted in {siteConfig.company.state}.
            Judgment on the award rendered by the arbitrator may be entered in any court having
            jurisdiction.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Class Action Waiver</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            You and {siteConfig.company.legalName} agree that each party may bring claims against the
            other only on an individual basis, and not as a plaintiff or class member in any
            purported class, consolidated, or representative action. The arbitrator may not
            consolidate more than one person&apos;s claims and may not otherwise preside over any
            form of a representative or class proceeding.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Governing Law</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            These Terms shall be governed by and construed in accordance with the laws of the State
            of {siteConfig.company.state}, without regard to its conflict of law provisions. Any
            dispute not subject to arbitration shall be resolved in the state or federal courts
            located in {siteConfig.company.state}.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Modifications</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We reserve the right to modify these Terms at any time. We will post the updated Terms
            on this page and update the &ldquo;Last updated&rdquo; date. Your continued use of our
            website after any changes constitutes acceptance of the revised Terms.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Severability</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If any provision of these Terms is held to be unenforceable or invalid, that provision
            will be limited or eliminated to the minimum extent necessary, and the remaining
            provisions shall remain in full force and effect.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Contact Us</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If you have any questions about these Terms, please contact us at {siteConfig.email}.
          </p>
        </div>
      </div>
    </div>
  );
}
