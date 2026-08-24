import { products } from "@/lib/data/products";
import { productCategories } from "@/config/site";
import ProductCard from "@/components/product/ProductCard";
import FadeIn from "@/components/animations/FadeIn";
import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop All Pottery Tools",
  description: "Browse our complete collection of premium pottery and clay tools including carving tools, cutting wires, trimming tools, molds, and more.",
};

export default function ShopPage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Header */}
      <div className="bg-ink py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-display text-cream mb-4">
            Shop All Tools
          </h1>
          <p className="text-cream/70 max-w-xl mx-auto">
            Discover premium pottery tools for every stage of your creative process.
          </p>
        </div>
      </div>

      {/* Category filter bar */}
      <div className="sticky top-16 z-40 glass border-b border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <Link
              href="/shop"
              className="px-4 py-2 rounded-full bg-clay text-cream text-sm font-semibold whitespace-nowrap"
            >
              All
            </Link>
            {productCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop/${cat.slug}`}
                className="px-4 py-2 rounded-full bg-sand hover:bg-sand-dark text-ink text-sm font-medium whitespace-nowrap transition-colors"
              >
                {cat.shortName}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Products grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <p className="text-sm text-ink-muted">{products.length} products</p>
        </div>
        <Suspense fallback={<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="aspect-square rounded-2xl shimmer" />
          ))}
        </div>}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product, idx) => (
              <FadeIn key={product.id} delay={(idx % 8) * 0.05}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>
        </Suspense>
      </div>
    </div>
  );
}
