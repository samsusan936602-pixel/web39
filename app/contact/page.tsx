import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Kiln & Hand for questions about orders, products, or anything else.",
};

export default function ContactPage() {
  return (
    <div className="bg-cream min-h-screen">
      <div className="bg-ink py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-cream">Contact Us</h1>
          <p className="text-cream/70 mt-2">
            We&apos;re here to help. Reach out with any questions or concerns.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold font-display text-ink mb-6">Send Us a Message</h2>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-ink mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-sand border border-sand-dark text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-clay transition-colors"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-ink mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-sand border border-sand-dark text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-clay transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-ink mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-sand border border-sand-dark text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-clay transition-colors"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-ink mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-sand border border-sand-dark text-ink placeholder:text-ink-muted/50 focus:outline-none focus:border-clay transition-colors resize-none"
                  placeholder="Tell us more about your question or concern..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-clay hover:bg-clay-dark text-cream font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold font-display text-ink mb-6">Company Information</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-clay/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-clay" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">Email</p>
                    <p className="text-ink-muted">{siteConfig.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">Phone</p>
                    <p className="text-ink-muted">{siteConfig.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-amber" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">Address</p>
                    <p className="text-ink-muted">
                      {siteConfig.company.legalName}<br />
                      {siteConfig.address.line1}<br />
                      {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}<br />
                      {siteConfig.address.country}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-clay/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-clay" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">Business Hours</p>
                    <p className="text-ink-muted">
                      Monday – Friday: 9:00 AM – 5:00 PM EST<br />
                      Saturday – Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-sand rounded-2xl p-6">
              <h3 className="text-lg font-bold font-display text-ink mb-2">
                Quick Links
              </h3>
              <p className="text-ink-muted leading-relaxed mb-4">
                Looking for quick answers? Check our FAQ or policies pages:
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="/faq" className="text-clay hover:text-clay-dark transition-colors">
                    Frequently Asked Questions →
                  </a>
                </li>
                <li>
                  <a href="/policies/shipping" className="text-clay hover:text-clay-dark transition-colors">
                    Shipping Policy →
                  </a>
                </li>
                <li>
                  <a href="/policies/returns" className="text-clay hover:text-clay-dark transition-colors">
                    Returns Policy →
                  </a>
                </li>
                <li>
                  <a href="/policies/warranty" className="text-clay hover:text-clay-dark transition-colors">
                    Warranty Policy →
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
