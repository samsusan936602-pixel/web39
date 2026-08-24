import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Kiln & Hand's Cookie Policy explaining types of cookies used and how to manage them.",
};

export default function CookiePolicyPage() {
  return (
    <div className="bg-cream min-h-screen">
      <div className="bg-ink py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-cream">Cookie Policy</h1>
          <p className="text-cream/70 mt-2">Last updated: January 2026</p>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <p className="text-ink-muted leading-relaxed mb-4">
            This Cookie Policy explains how {siteConfig.company.legalName} (&ldquo;we&rdquo;,
            &ldquo;us&rdquo;, or &ldquo;our&rdquo;) uses cookies and similar tracking technologies
            on our website {siteConfig.url}. By using our website, you consent to the use of
            cookies as described in this policy.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">What Are Cookies?</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Cookies are small text files that are placed on your device when you visit a website.
            They allow the website to recognize your device and remember information about your
            visit, such as your preferences, login state, and items in your shopping cart. Cookies
            are widely used to make websites work efficiently and to provide reporting and
            personalization.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Types of Cookies We Use</h2>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>
              <strong className="text-ink">Essential Cookies:</strong> These cookies are necessary
              for the website to function properly. They enable core functionality such as security,
              account authentication, and shopping cart management. The website cannot function
              without these cookies.
            </li>
            <li>
              <strong className="text-ink">Performance Cookies:</strong> These cookies collect
              information about how visitors use our website, such as which pages are visited most
              often. This helps us improve website performance and user experience.
            </li>
            <li>
              <strong className="text-ink">Functional Cookies:</strong> These cookies remember your
              preferences and choices, such as language or region, to provide a more personalized
              experience.
            </li>
            <li>
              <strong className="text-ink">Analytics Cookies:</strong> These cookies help us
              understand how visitors interact with our website by collecting and reporting
              information anonymously.
            </li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">How We Use Cookies</h2>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Remember items in your shopping cart</li>
            <li>Recognize you when you return to our website</li>
            <li>Keep you logged into your account</li>
            <li>Track and analyze website traffic and user behavior</li>
            <li>Improve website performance and functionality</li>
            <li>Provide personalized content and recommendations</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Third-Party Cookies</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We may use third-party service providers that set their own cookies on your device.
            These may include:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Payment processors (e.g., Stripe, PayPal) for secure transactions</li>
            <li>Analytics providers for website traffic analysis</li>
            <li>Shipping carriers for order tracking</li>
          </ul>
          <p className="text-ink-muted leading-relaxed mb-4">
            These third parties use cookies in accordance with their own privacy policies. We
            encourage you to review their policies for more information.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Managing Cookies</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            You have the right to accept or decline cookies. Most web browsers automatically accept
            cookies, but you can modify your browser settings to decline cookies if you prefer. Here
            is how to manage cookies in popular browsers:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li><strong className="text-ink">Google Chrome:</strong> Settings &gt; Privacy and security &gt; Cookies and other site data</li>
            <li><strong className="text-ink">Mozilla Firefox:</strong> Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data</li>
            <li><strong className="text-ink">Safari:</strong> Preferences &gt; Privacy &gt; Cookies and website data</li>
            <li><strong className="text-ink">Microsoft Edge:</strong> Settings &gt; Cookies and site permissions</li>
          </ul>
          <p className="text-ink-muted leading-relaxed mb-4">
            Please note that disabling cookies may affect the functionality of our website. Some
            features, such as the shopping cart and account login, may not work properly without
            cookies.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Changes to This Cookie Policy</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            We may update this Cookie Policy from time to time. We will post any changes on this
            page and update the &ldquo;Last updated&rdquo; date. We encourage you to review this
            page periodically.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Contact Us</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If you have any questions about our Cookie Policy, please contact us at{" "}
            {siteConfig.email}.
          </p>
        </div>
      </div>
    </div>
  );
}
