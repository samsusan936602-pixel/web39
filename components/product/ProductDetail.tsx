"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Check } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";
import Link from "next/link";

export default function ProductDetail({ product, compact }: { product: Product; compact?: boolean }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants.find((v) => v.available) || product.variants[0]
  );
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  if (compact) {
    return (
      <Link href={`/product/${product.slug}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl bg-sand aspect-square mb-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        <h3 className="font-semibold text-ink text-sm line-clamp-2 group-hover:text-clay transition-colors">
          {product.title}
        </h3>
        <p className="font-bold text-ink mt-1">{formatPrice(product.price)}</p>
      </Link>
    );
  }

  const handleAddToCart = () => {
    addItem(product, selectedVariant, quantity);
    openCart();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Image gallery */}
        <div>
          <motion.div
            key={selectedImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative aspect-square rounded-2xl overflow-hidden bg-sand mb-4"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.images[selectedImage]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === idx ? "border-clay" : "border-transparent"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={`${product.title} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product info */}
        <div>
          <p className="text-xs text-ink-muted uppercase tracking-wider mb-2">
            {product.vendor || product.productType}
          </p>
          <h1 className="text-3xl font-bold font-display text-ink mb-4">{product.title}</h1>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-clay">{formatPrice(selectedVariant.price)}</span>
            {product.compareAtPrice && (
              <span className="text-lg text-ink-muted line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          <p className="text-ink-muted mb-8 leading-relaxed">{product.description}</p>

          {/* Variants */}
          {product.variants.length > 1 && (
            <div className="mb-6">
              <p className="text-sm font-semibold text-ink mb-3">Options:</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    disabled={!variant.available}
                    className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${
                      selectedVariant.id === variant.id
                        ? "border-clay bg-clay/10 text-clay"
                        : variant.available
                        ? "border-sand hover:border-clay/50 text-ink"
                        : "border-sand text-ink-muted/50 cursor-not-allowed line-through"
                    }`}
                  >
                    {variant.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-ink mb-3">Quantity:</p>
            <div className="flex items-center gap-3">
              <div className="flex items-center border-2 border-sand rounded-xl">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-sand transition-colors rounded-l-xl"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-sand transition-colors rounded-r-xl"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              {selectedVariant.available ? (
                <span className="text-sm text-sage flex items-center gap-1">
                  <Check className="w-4 h-4" /> In Stock
                </span>
              ) : (
                <span className="text-sm text-clay">Out of Stock</span>
              )}
            </div>
          </div>

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            disabled={!selectedVariant.available}
            className="w-full bg-clay hover:bg-clay-dark disabled:bg-sand disabled:text-ink-muted text-cream font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 mb-6"
          >
            <ShoppingBag className="w-5 h-5" />
            {selectedVariant.available ? "Add to Cart" : "Sold Out"}
          </button>

          {/* Features */}
          <div className="space-y-3 pt-6 border-t border-sand">
            <div className="flex items-center gap-3 text-sm text-ink-muted">
              <Check className="w-4 h-4 text-sage" /> Free shipping on orders over $75
            </div>
            <div className="flex items-center gap-3 text-sm text-ink-muted">
              <Check className="w-4 h-4 text-sage" /> 7-day return policy
            </div>
            <div className="flex items-center gap-3 text-sm text-ink-muted">
              <Check className="w-4 h-4 text-sage" /> Secure checkout
            </div>
            <div className="flex items-center gap-3 text-sm text-ink-muted">
              <Check className="w-4 h-4 text-sage" /> SKU: {selectedVariant.sku}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
