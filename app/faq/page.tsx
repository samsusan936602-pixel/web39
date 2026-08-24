import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import JsonLd from "@/components/layout/JsonLd";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about shipping, returns, products, and orders at Kiln & Hand.",
};

export default function FAQPage() {
  const faqs = [
    {
      category: "Shipping",
      questions: [
        {
          q: "How long does order processing take?",
          a: `Orders are processed within ${siteConfig.shipping.processingDays}. Orders placed on weekends or holidays will be processed on the next business day.`,
        },
        {
          q: "How long does delivery take?",
          a: `After your order is processed, estimated delivery time is ${siteConfig.shipping.deliveryDays}.`,
        },
        {
          q: "How much does shipping cost?",
          a: `We offer a flat shipping rate of $${siteConfig.shipping.flatRate} on all orders. Orders over $${siteConfig.shipping.freeThreshold} qualify for free shipping.`,
        },
        {
          q: "Do you offer international shipping?",
          a: "At this time, we ship within the United States only. We are working to expand our shipping capabilities to serve international customers in the future.",
        },
        {
          q: "How do I track my order?",
          a: "Once your order ships, you will receive an email with a tracking number. You can use this number to track your package through the carrier's website.",
        },
      ],
    },
    {
      category: "Returns",
      questions: [
        {
          q: "What is your return policy?",
          a: `We offer a ${siteConfig.returns.windowDays}-day return window. If you are not completely satisfied with your purchase, you may return eligible items within ${siteConfig.returns.windowDays} days of delivery for a full refund. Items must be unused and in their original packaging.`,
        },
        {
          q: "Which items are non-returnable?",
          a: "Clearance and final sale items, personalized or custom-engraved items, and gift cards cannot be returned. Items that have been used, modified, or damaged by the customer are also non-returnable.",
        },
        {
          q: "How do I start a return?",
          a: `Email us at ${siteConfig.email} with your order number and the reason for your return within ${siteConfig.returns.windowDays} days of delivery. We will review your request and send you a Return Authorization with return instructions.`,
        },
        {
          q: "Who pays for return shipping?",
          a: "Customers are responsible for return shipping costs unless the return is due to our error or a defective product.",
        },
        {
          q: "Do you offer exchanges?",
          a: "We do not offer direct exchanges. Please return the original item following our return process and place a new order for the desired item.",
        },
      ],
    },
    {
      category: "Products",
      questions: [
        {
          q: "What types of pottery tools do you sell?",
          a: "We offer a wide range of pottery tools including carving tools, cutting wires, trimming tools, wheel accessories, molds and stamps, texture stamps, tool storage solutions, and beginner kits.",
        },
        {
          q: "Are your tools suitable for beginners?",
          a: "Yes. The shop includes beginner kits with tools for getting started. Review each product page for the included items and available options.",
        },
        {
          q: "Do you offer tool recommendations?",
          a: `You can review product descriptions, images, and categories to compare tools. For an order-related question, contact us at ${siteConfig.email}.`,
        },
        {
          q: "Are your tools tested?",
          a: "Product pages provide the product description, available options, images, and manufacturer information supplied with each listing.",
        },
      ],
    },
    {
      category: "Orders",
      questions: [
        {
          q: "How can I cancel my order?",
          a: "If you wish to cancel your order, please contact us as soon as possible. Orders that have not yet shipped can be cancelled for a full refund. Once an order has shipped, it must be processed as a return.",
        },
        {
          q: "What if I receive a damaged or defective item?",
          a: `If you receive a damaged or defective item, please contact us within 7 days of delivery at ${siteConfig.email}. Include your order number and photos of the issue, and we will arrange a replacement or refund.`,
        },
        {
          q: "What payment methods do you accept?",
          a: "We accept major credit cards (Visa, Mastercard, American Express, Discover) and other payment methods at checkout. All transactions are encrypted and secure.",
        },
        {
          q: "Do you offer a warranty on your tools?",
          a: `Yes. Electronic tools and accessories come with a ${siteConfig.warranty.electronics} warranty, and non-electronic tools come with a ${siteConfig.warranty.nonElectronics} warranty. See our Warranty Policy for full details.`,
        },
      ],
    },
  ];

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.flatMap((section) =>
      section.questions.map((item) => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.a,
        },
      }))
    ),
  };

  return (
    <div className="bg-cream min-h-screen">
      <JsonLd data={faqLd} />
      <div className="bg-ink py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-cream">Frequently Asked Questions</h1>
          <p className="text-cream/70 mt-2">
            Find answers to common questions about shipping, returns, products, and orders.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-12">
          {faqs.map((section) => (
            <div key={section.category}>
              <h2 className="text-2xl font-bold font-display text-ink mb-6 pb-2 border-b border-sand-dark">
                {section.category}
              </h2>
              <div className="space-y-6">
                {section.questions.map((item, idx) => (
                  <div key={idx} className="bg-sand rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-ink mb-2">
                      {item.q}
                    </h3>
                    <p className="text-ink-muted leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="bg-ink rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold font-display text-cream mb-2">
              Still Have Questions?
            </h2>
            <p className="text-cream/70 mb-6">
              We&apos;re here to help. Reach out and we&apos;ll get back to you as soon as possible.
            </p>
            <a
              href="/contact"
              className="inline-block bg-clay hover:bg-clay-dark text-cream font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
