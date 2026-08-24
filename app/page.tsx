import ParallaxHero from "@/components/animations/ParallaxHero";
import FadeIn from "@/components/animations/FadeIn";
import ProductCard from "@/components/product/ProductCard";
import { getFeaturedProducts } from "@/lib/data/products";
import { productCategories, siteConfig } from "@/config/site";
import Link from "next/link";
import { Truck, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import JsonLd from "@/components/layout/JsonLd";

export default function HomePage() {
  const featured = getFeaturedProducts();

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": siteConfig.name,
    "url": siteConfig.url,
    "email": siteConfig.email,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": siteConfig.address.city,
      "addressRegion": siteConfig.address.state,
      "addressCountry": siteConfig.address.country,
    },
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": siteConfig.name,
    "url": siteConfig.url,
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${siteConfig.url}/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <JsonLd data={[orgLd, websiteLd]} />
      {/* 1. Hero */}
      <ParallaxHero />

      {/* 2. Trust Bar */}
      <section className="bg-ink py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: "Free Shipping", desc: `On orders over $${siteConfig.shipping.freeThreshold}` },
              { icon: RotateCcw, title: "7-Day Returns", desc: "Hassle-free returns" },
              { icon: ShieldCheck, title: "Secure Checkout", desc: "Encrypted & protected" },
              { icon: Sparkles, title: "Premium Quality", desc: "Professional grade tools" },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <item.icon className="w-6 h-6 text-clay flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-cream">{item.title}</p>
                  <p className="text-xs text-cream/60">{item.desc}</p>
                </div>
              </div>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* 3. Category Tiles */}
      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <p className="text-clay text-sm uppercase tracking-[0.2em] mb-2">Explore</p>
              <h2 className="text-4xl font-bold font-display text-ink">Shop by Category</h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {productCategories.map((cat, idx) => (
              <FadeIn key={cat.slug} delay={idx * 0.05}>
                <Link
                  href={`/shop/${cat.slug}`}
                  className="group block relative aspect-square rounded-2xl overflow-hidden bg-sand hover:shadow-xl transition-shadow"
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-clay/10 group-hover:bg-clay/20 flex items-center justify-center mb-3 transition-colors">
                      <Sparkles className="w-7 h-7 text-clay" />
                    </div>
                    <h3 className="font-semibold text-ink text-sm md:text-base mb-1">{cat.name}</h3>
                    <p className="text-xs text-ink-muted line-clamp-2">{cat.shortName}</p>
                  </div>
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-clay rounded-2xl transition-colors" />
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Products */}
      <section className="py-20 bg-sand/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-clay text-sm uppercase tracking-[0.2em] mb-2">Curated</p>
                <h2 className="text-4xl font-bold font-display text-ink">Featured Products</h2>
              </div>
              <Link href="/shop" className="text-sm font-semibold text-clay hover:text-clay-dark transition-colors">
                View All →
              </Link>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featured.map((product, idx) => (
              <FadeIn key={product.id} delay={idx * 0.05}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Content Guide */}
      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative rounded-3xl overflow-hidden bg-ink p-12 md:p-16">
              <div className="absolute top-0 right-0 w-64 h-64 bg-clay/20 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-sage/20 rounded-full blur-3xl" />
              <div className="relative">
                <p className="text-amber text-sm uppercase tracking-[0.2em] mb-3">Guide</p>
                <h2 className="text-3xl md:text-4xl font-bold font-display text-cream mb-4">
                  How to Choose the Right Pottery Tools
                </h2>
                <p className="text-cream/70 mb-8 max-w-2xl">
                  Whether you&apos;re a beginner setting up your first studio or an experienced
                  ceramicist upgrading your toolkit, understanding the right tools for each
                  stage of the process is essential. From carving and trimming to texturing
                  and finishing, each tool serves a specific purpose in bringing your vision to life.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {[
                    { step: "01", title: "Identify Your Needs", desc: "Determine your skill level and the type of pottery you want to create." },
                    { step: "02", title: "Choose Your Tools", desc: "Select tools that match your technique — wheel throwing, hand building, or sculpting." },
                    { step: "03", title: "Start Creating", desc: "Begin with a beginner kit and expand your collection as you grow." },
                  ].map((item) => (
                    <div key={item.step} className="border-l-2 border-clay/40 pl-4">
                      <p className="text-clay text-xs font-bold mb-1">{item.step}</p>
                      <h3 className="text-cream font-semibold mb-1">{item.title}</h3>
                      <p className="text-cream/60 text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
                <Link
                  href="/faq"
                  className="inline-block bg-clay hover:bg-clay-dark text-cream font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  Read More Guides
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 6. Brand Story */}
      <section className="py-20 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero/hero-story.jpg"
                  alt="Pottery studio with tools"
                  className="w-full h-full object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div>
                <p className="text-clay text-sm uppercase tracking-[0.2em] mb-3">Our Story</p>
                <h2 className="text-3xl md:text-4xl font-bold font-display text-ink mb-6">
                  Tools Made for Makers, by Makers
                </h2>
                <p className="text-ink-muted mb-4">
                  Explore a focused selection of pottery and clay tools, organized by
                  technique and studio task. Product pages include images, options, and
                  details to help you compare tools before placing an order.
                </p>
                <p className="text-ink-muted mb-8">
                  From carving and trimming to texturing and wheel work, the catalog
                  makes it easy to browse tools for the stage of your practice that
                  you&apos;re working on now.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-clay font-semibold hover:text-clay-dark transition-colors"
                >
                  Learn More About Us →
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 7. Newsletter */}
      <section className="py-20 bg-ink">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <p className="text-amber text-sm uppercase tracking-[0.2em] mb-3">Stay Connected</p>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-cream mb-4">
              Join Our Community
            </h2>
            <p className="text-cream/70 mb-8">
              Subscribe for product updates, pottery tips, and exclusive offers.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 rounded-xl bg-cream/10 border border-cream/20 text-cream placeholder:text-cream/40 focus:outline-none focus:border-clay transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-clay hover:bg-clay-dark text-cream font-semibold px-6 py-3 rounded-xl transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
