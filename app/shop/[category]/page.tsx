import { products, getProductsByCategory } from "@/lib/data/products";
import { productCategories } from "@/config/site";
import ProductCard from "@/components/product/ProductCard";
import FadeIn from "@/components/animations/FadeIn";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export function generateStaticParams() {
  return productCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = productCategories.find((c) => c.slug === category);
  if (!cat) return { title: "Category Not Found" };
  return {
    title: cat.name,
    description: cat.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = productCategories.find((c) => c.slug === category);
  if (!cat) notFound();

  const categoryProducts = getProductsByCategory(category);

  return (
    <div className="bg-cream min-h-screen">
      {/* Header */}
      <div className="bg-ink py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-clay text-sm uppercase tracking-[0.2em] mb-2">Category</p>
          <h1 className="text-4xl md:text-5xl font-bold font-display text-cream mb-4">
            {cat.name}
          </h1>
          <p className="text-cream/70 max-w-xl mx-auto">{cat.description}</p>
        </div>
      </div>

      {/* Category filter bar */}
      <div className="sticky top-16 z-40 glass border-b border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <Link
              href="/shop"
              className="px-4 py-2 rounded-full bg-sand hover:bg-sand-dark text-ink text-sm font-medium whitespace-nowrap transition-colors"
            >
              All
            </Link>
            {productCategories.map((c) => (
              <Link
                key={c.slug}
                href={`/shop/${c.slug}`}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  c.slug === category
                    ? "bg-clay text-cream"
                    : "bg-sand hover:bg-sand-dark text-ink"
                }`}
              >
                {c.shortName}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Products grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-6">
          <p className="text-sm text-ink-muted">{categoryProducts.length} products</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categoryProducts.map((product, idx) => (
            <FadeIn key={product.id} delay={(idx % 8) * 0.05}>
              <ProductCard product={product} />
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
