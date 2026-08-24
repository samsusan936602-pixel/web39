"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { products } from "@/lib/data/products";
import { productCategories } from "@/config/site";
import { formatPrice } from "@/lib/utils";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handler);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.productType.toLowerCase().includes(q) ||
          p.vendor.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [query]);

  const categoryResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return productCategories.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.length > 0) {
      router.push(`/product/${results[0].slug}`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center pt-20 px-4">
      <div
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-cream rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-scale-in">
        {/* Search input */}
        <form onSubmit={handleSubmit} className="flex items-center gap-3 p-4 border-b border-sand">
          <Search className="w-5 h-5 text-ink-muted flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for pottery tools, categories..."
            className="flex-1 bg-transparent text-ink placeholder:text-ink-muted/50 focus:outline-none text-lg"
            autoComplete="off"
          />
          <button type="button" onClick={onClose} className="text-ink-muted hover:text-ink transition-colors">
            <X className="w-5 h-5" />
          </button>
        </form>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto">
          {query.trim() === "" ? (
            <div className="p-8 text-center text-ink-muted">
              <Search className="w-12 h-12 mx-auto mb-3 text-sand" />
              <p className="text-sm">Start typing to search our collection</p>
              <div className="flex flex-wrap gap-2 justify-center mt-4">
                {productCategories.slice(0, 4).map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() => {
                      router.push(`/shop/${cat.slug}`);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-full bg-sand hover:bg-sand-dark text-ink text-xs font-medium transition-colors"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 && categoryResults.length === 0 ? (
            <div className="p-8 text-center text-ink-muted">
              <p className="text-sm">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-xs mt-2">Try searching for &ldquo;carving&rdquo;, &ldquo;wire&rdquo;, or &ldquo;beginner kit&rdquo;</p>
            </div>
          ) : (
            <div className="p-2">
              {/* Category results */}
              {categoryResults.length > 0 && (
                <div className="mb-2">
                  <p className="px-3 py-1 text-xs uppercase tracking-wider text-ink-muted">Categories</p>
                  {categoryResults.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/shop/${cat.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-sand transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-clay/10 flex items-center justify-center flex-shrink-0">
                        <Search className="w-4 h-4 text-clay" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ink">{cat.name}</p>
                        <p className="text-xs text-ink-muted line-clamp-1">{cat.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* Product results */}
              {results.length > 0 && (
                <div>
                  <p className="px-3 py-1 text-xs uppercase tracking-wider text-ink-muted">
                    Products ({results.length})
                  </p>
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-sand transition-colors"
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-sand flex-shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-ink truncate">{product.title}</p>
                        <p className="text-xs text-ink-muted capitalize">{product.category.replace(/-/g, " ")}</p>
                      </div>
                      <p className="text-sm font-bold text-clay flex-shrink-0">{formatPrice(product.price)}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
