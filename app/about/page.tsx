import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { Sparkles, Heart, Hammer, Leaf, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Kiln & Hand's story, mission, and values as a provider of premium pottery and clay tools.",
};

export default function AboutPage() {
  return (
    <div className="bg-cream min-h-screen">
      <div className="bg-ink py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-cream">About Kiln &amp; Hand</h1>
          <p className="text-cream/70 mt-2">{siteConfig.tagline}</p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          {/* Brand Story */}
          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Our Story</h2>
          <div className="rounded-3xl overflow-hidden aspect-[16/9] mb-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero/hero-main.jpg"
              alt="Pottery studio with clay and tools"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-ink-muted leading-relaxed mb-4">
            {siteConfig.name} is an online catalog for pottery and clay tools. Browse the collection
            by technique, compare product options, and find tools for carving, trimming, texturing,
            wheel work, and more.
          </p>
          <p className="text-ink-muted leading-relaxed mb-4">
            Each product page presents its available images, product options, price, and description
            so you can review the listing before adding it to your cart.
          </p>

          {/* Mission */}
          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Our Mission</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Our goal is to make it straightforward to browse pottery tools by task and compare the
            product details that matter to your practice.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="rounded-2xl overflow-hidden aspect-[4/3]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/about-1.jpg"
                alt="Hands shaping clay on a pottery wheel"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[4/3]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/about-2.jpg"
                alt="Pottery tools arranged on a workbench"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Values */}
          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <div className="bg-sand rounded-2xl p-6">
              <div className="w-12 h-12 rounded-full bg-clay/10 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-clay" />
              </div>
              <h3 className="text-lg font-bold font-display text-ink mb-2">Quality First</h3>
              <p className="text-ink-muted leading-relaxed">
                Use product images, specifications, options, and descriptions to compare items
                before ordering.
              </p>
            </div>
            <div className="bg-sand rounded-2xl p-6">
              <div className="w-12 h-12 rounded-full bg-sage/10 flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-sage" />
              </div>
              <h3 className="text-lg font-bold font-display text-ink mb-2">Maker Community</h3>
              <p className="text-ink-muted leading-relaxed">
                Browse tools for different techniques, from a first set of essentials to specialized
                studio tasks.
              </p>
            </div>
            <div className="bg-sand rounded-2xl p-6">
              <div className="w-12 h-12 rounded-full bg-amber/10 flex items-center justify-center mb-4">
                <Hammer className="w-6 h-6 text-amber" />
              </div>
              <h3 className="text-lg font-bold font-display text-ink mb-2">Craftsmanship</h3>
              <p className="text-ink-muted leading-relaxed">
                The catalog includes tools for shaping, refining, decorating, and organizing clay work.
              </p>
            </div>
            <div className="bg-sand rounded-2xl p-6">
              <div className="w-12 h-12 rounded-full bg-clay/10 flex items-center justify-center mb-4">
                <Leaf className="w-6 h-6 text-clay" />
              </div>
              <h3 className="text-lg font-bold font-display text-ink mb-2">Sustainability</h3>
              <p className="text-ink-muted leading-relaxed">
                Consult individual product listings for the material and manufacturer information
                available for each item.
              </p>
            </div>
          </div>

          {/* Team / Community */}
          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Explore the Collection</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Browse the shop by category to find tools for your current project. If you need help
            with an order, use the contact page to send a question through the available support channel.
          </p>

          <div className="bg-sand rounded-2xl p-8 mt-8 text-center">
            <Users className="w-10 h-10 text-clay mx-auto mb-4" />
            <h3 className="text-xl font-bold font-display text-ink mb-2">
              Join Our Community
            </h3>
            <p className="text-ink-muted leading-relaxed mb-6 max-w-xl mx-auto">
              Whether you&apos;re just starting out or have decades of experience, we&apos;d love to
              help you on your creative journey. Reach out with questions, browse our guides, or
              explore our curated selection of pottery tools.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/shop"
                className="bg-clay hover:bg-clay-dark text-cream font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Shop Tools
              </Link>
              <Link
                href="/contact"
                className="border border-ink text-ink hover:bg-ink hover:text-cream font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
