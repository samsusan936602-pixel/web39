import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Kiln & Hand's privacy policy including data collection, usage, third-party sharing, and CCPA rights.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-cream min-h-screen">
      <div className="bg-ink py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-cream">Privacy Policy</h1>
          <p className="text-cream/70 mt-2">Last updated: January 2026</p>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <p className="text-ink-muted leading-relaxed mb-4">
            {siteConfig.company.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;)
            is committed to protecting your privacy. This Privacy Policy explains how we collect,
            use, disclose, and safeguard your information when you visit our website{" "}
            {siteConfig.url} or make a purchase from us. This policy complies with the California
            Consumer Privacy Act (CCPA) and other applicable privacy laws.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Information We Collect</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We collect information you provide directly to us, as well as information automatically
            collected when you use our website:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>
              <strong className="text-ink">Personal Information:</strong> Name, email address,
              shipping address, billing address, phone number, and payment information when you
              place an order or create an account.
            </li>
            <li>
              <strong className="text-ink">Order Information:</strong> Products purchased,
              transaction history, and order preferences.
            </li>
            <li>
              <strong className="text-ink">Technical Information:</strong> IP address, browser
              type, device information, pages visited, and referral URLs.
            </li>
            <li>
              <strong className="text-ink">Cookies:</strong> Session cookies and persistent
              cookies used to enhance your browsing experience (see our Cookie Policy for
              details).
            </li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">How We Use Your Information</h2>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Process and fulfill your orders, including shipping and returns</li>
            <li>Communicate with you about your orders, account, and customer service inquiries</li>
            <li>Send marketing emails and promotional materials (you may opt out at any time)</li>
            <li>Improve our website, products, and services</li>
            <li>Detect, prevent, and address fraud or security issues</li>
            <li>Comply with legal obligations and protect our rights</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Sharing of Information with Third Parties</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We do not sell, trade, or rent your personal information to third parties. We may share
            your information with:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li><strong className="text-ink">Service Providers:</strong> Payment processors, shipping carriers, and analytics providers who help us operate our business</li>
            <li><strong className="text-ink">Legal Authorities:</strong> When required by law, court order, or to protect our legal rights</li>
            <li><strong className="text-ink">Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Cookies</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We use cookies and similar tracking technologies to track activity on our website and
            store certain information. Cookies help us improve your experience by remembering your
            preferences, keeping items in your cart, and understanding how you use our site. For
            more details, please review our Cookie Policy.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Children&apos;s Privacy</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Our website is not intended for children under the age of 13. We do not knowingly
            collect personal information from children under 13. If you believe a child has provided
            us with personal information, please contact us at {siteConfig.email} and we will take
            steps to delete such information.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Data Security</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We implement reasonable technical and organizational security measures to protect your
            personal information from unauthorized access, alteration, disclosure, or destruction.
            These measures include SSL encryption for data transmission, secure payment processing,
            and restricted access to personal data within our organization. However, no method of
            transmission over the internet is 100% secure.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Data Retention</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We retain your personal information for as long as necessary to fulfill the purposes
            outlined in this policy, comply with legal obligations, resolve disputes, and enforce
            our agreements. Order information is typically retained for 7 years for tax and
            accounting purposes. You may request deletion of your personal data, subject to
            applicable legal requirements.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Your Rights Under the CCPA</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If you are a California resident, you have the following rights under the California
            Consumer Privacy Act (CCPA):
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li><strong className="text-ink">Right to Know:</strong> You may request the categories and specific pieces of personal information we have collected about you</li>
            <li><strong className="text-ink">Right to Delete:</strong> You may request that we delete your personal information, subject to certain exceptions</li>
            <li><strong className="text-ink">Right to Opt-Out:</strong> You may opt out of the &ldquo;sale&rdquo; of your personal information (see &ldquo;Do Not Sell My Info&rdquo; below)</li>
            <li><strong className="text-ink">Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your CCPA rights</li>
            <li><strong className="text-ink">Right to Access:</strong> You may request a copy of the personal information we hold about you</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Do Not Sell My Personal Information</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Under the CCPA, &ldquo;sale&rdquo; is defined broadly and may include certain types of
            data sharing with third parties for targeted advertising or other commercial purposes.
            {siteConfig.name} does not sell your personal information. If our practices change in
            the future, we will update this policy and provide an opt-out mechanism. To exercise
            your right to opt-out, please contact us at {siteConfig.email}.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Exercising Your Rights</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            To exercise any of your rights under the CCPA, please contact us using the information
            below. We will verify your identity before processing your request and respond within
            45 days of receiving your request, as required by law.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Changes to This Privacy Policy</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We may update this Privacy Policy from time to time. We will notify you of any changes
            by posting the updated policy on this page and updating the &ldquo;Last updated&rdquo;
            date. We encourage you to review this page periodically.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Contact Us</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If you have questions or concerns about this Privacy Policy or our data practices,
            please contact us:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Email: {siteConfig.email}</li>
            <li>Company: {siteConfig.company.legalName}</li>
            <li>Address: {siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
