import { products, getProductBySlug } from "@/lib/data/products";
import { productCategories, siteConfig } from "@/config/site";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import ProductDetail from "@/components/product/ProductDetail";
import JsonLd from "@/components/layout/JsonLd";

const hasPublicSiteUrl = URL.canParse(siteConfig.url);

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.title,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.title,
      description: product.description.slice(0, 160),
      ...(hasPublicSiteUrl ? { images: product.images.slice(0, 1) } : {}),
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const cat = productCategories.find((c) => c.slug === product.category);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": siteConfig.url },
      { "@type": "ListItem", "position": 2, "name": "Shop", "item": `${siteConfig.url}/shop` },
      ...(cat ? [{ "@type": "ListItem", "position": 3, "name": cat.name, "item": `${siteConfig.url}/shop/${cat.slug}` }] : []),
      { "@type": "ListItem", "position": cat ? 4 : 3, "name": product.title, "item": `${siteConfig.url}/product/${product.slug}` },
    ],
  };

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.title,
    "description": product.description.slice(0, 160),
    "image": product.images.map((img) => img.startsWith("http") ? img : `${siteConfig.url}${img}`),
    "sku": product.variants[0]?.sku || product.id,
    "brand": { "@type": "Brand", "name": product.vendor || siteConfig.name },
    "category": cat?.name || product.category,
    "offers": {
      "@type": "Offer",
      "price": product.price,
      "priceCurrency": "USD",
      "availability": product.variants.find((v) => v.available)
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      "url": `${siteConfig.url}/product/${product.slug}`,
      "seller": { "@type": "Organization", "name": siteConfig.name },
    },
  };

  return (
    <div className="bg-cream min-h-screen">
      <JsonLd data={[breadcrumbLd, productLd]} />
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm text-ink-muted">
          <Link href="/" className="hover:text-clay">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-clay">Shop</Link>
          <span>/</span>
          {cat && (
            <>
              <Link href={`/shop/${cat.slug}`} className="hover:text-clay">{cat.name}</Link>
              <span>/</span>
            </>
          )}
          <span className="text-ink font-medium truncate">{product.title}</span>
        </nav>
      </div>

      <ProductDetail product={product} />

      {/* Related products */}
      {related.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl font-bold font-display text-ink mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductDetail key={p.id} product={p} compact />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
