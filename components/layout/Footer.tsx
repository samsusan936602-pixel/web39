import Link from "next/link";
import { siteConfig, productCategories } from "@/config/site";
import PaymentIcons from "@/components/payment/PaymentIcons";

export default function Footer() {
  const policyLinks = [
    { label: "Shipping Policy", href: "/policies/shipping" },
    { label: "Returns Policy", href: "/policies/returns" },
    { label: "Refund Policy", href: "/policies/refund" },
    { label: "Privacy Policy", href: "/policies/privacy" },
    { label: "Terms of Service", href: "/policies/terms" },
    { label: "Warranty Policy", href: "/policies/warranty" },
    { label: "Cookie Policy", href: "/policies/cookie" },
    { label: "Prop 65 Warning", href: "/policies/prop65" },
    { label: "Accessibility Statement", href: "/policies/accessibility" },
  ];

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-bold font-display mb-4">
              Kiln <span className="text-clay">&amp;</span> Hand
            </h3>
            <p className="text-sm text-cream/70 mb-4">
              {siteConfig.tagline}
            </p>
            <div className="mt-6">
              <p className="text-xs uppercase tracking-wider text-cream/50 mb-3">
                We Accept
              </p>
              <PaymentIcons />
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-cream/60 mb-4">
              Shop
            </h4>
            <ul className="space-y-2">
              {productCategories.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/shop/${cat.slug}`}
                    className="text-sm text-cream/80 hover:text-clay transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Categories */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-cream/60 mb-4">
              More
            </h4>
            <ul className="space-y-2">
              {productCategories.slice(5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/shop/${cat.slug}`}
                    className="text-sm text-cream/80 hover:text-clay transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/about"
                  className="text-sm text-cream/80 hover:text-clay transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-cream/80 hover:text-clay transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-sm text-cream/80 hover:text-clay transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-cream/60 mb-4">
              Legal &amp; Policies
            </h4>
            <ul className="space-y-2">
              {policyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/80 hover:text-clay transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/policies/privacy"
                  className="text-sm text-cream/80 hover:text-clay transition-colors"
                >
                  Do Not Sell My Info
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-cream/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-cream/50">
              &copy; {new Date().getFullYear()} {siteConfig.company.legalName}. All rights reserved.
            </p>
            <p className="text-xs text-cream/50">
              {siteConfig.address.city}, {siteConfig.address.state}, {siteConfig.address.country}
            </p>
            <Link
              href="/policies/prop65"
              className="text-xs text-cream/50 hover:text-clay transition-colors"
            >
              California Prop 65 Warning
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
