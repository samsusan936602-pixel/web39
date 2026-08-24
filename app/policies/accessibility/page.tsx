import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "Kiln & Hand's commitment to web accessibility and WCAG 2.1 AA compliance.",
};

export default function AccessibilityPage() {
  return (
    <div className="bg-cream min-h-screen">
      <div className="bg-ink py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-cream">Accessibility Statement</h1>
          <p className="text-cream/70 mt-2">Last updated: January 2026</p>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Our Commitment</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            {siteConfig.company.legalName} is committed to making our website accessible to all
            users, including those with disabilities. We strive to ensure that our website meets or
            exceeds the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards, as set
            forth by the World Wide Web Consortium (W3C). We believe that everyone should have equal
            access to the products and information we provide.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Measures We Have Taken</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            To ensure accessibility, we have implemented the following measures:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Designed our website with clear, logical navigation and structure</li>
            <li>Provided text alternatives for non-text content such as images and icons</li>
            <li>Ensured sufficient color contrast between text and background elements</li>
            <li>Made all functionality available from a keyboard for users who cannot use a mouse</li>
            <li>Used descriptive headings and labels for forms and interactive elements</li>
            <li>Ensured that pages are readable and functional when text is resized</li>
            <li>Provided clear focus indicators for keyboard navigation</li>
            <li>Conducted regular accessibility audits and testing</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Ongoing Efforts</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Accessibility is an ongoing effort. We continuously work to improve the user experience
            for everyone and apply the latest accessibility standards. We regularly review our
            website using both automated tools and manual testing to identify and address
            accessibility issues.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Third-Party Content</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Our website may contain content or links to third-party websites or services that we do
            not control. While we strive to ensure that all content on our site is accessible, we
            cannot guarantee the accessibility of third-party content.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Reporting Accessibility Issues</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            If you encounter any accessibility barriers while using our website, or if you have
            suggestions for improvement, please let us know. We take accessibility feedback
            seriously and will make reasonable efforts to address any issues promptly.
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Email: {siteConfig.email}</li>
            <li>Phone: {siteConfig.phone}</li>
            <li>Address: {siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Compatibility</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Our website is designed to be compatible with the following assistive technologies:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Screen readers (NVDA, JAWS, VoiceOver)</li>
            <li>Speech recognition software</li>
            <li>Keyboard-only navigation</li>
            <li>Browser zoom and text resizing features</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
