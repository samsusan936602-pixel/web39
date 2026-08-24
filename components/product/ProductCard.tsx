"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const availableVariant = product.variants.find((v) => v.available) || product.variants[0];

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="group"
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative overflow-hidden rounded-2xl bg-sand aspect-square mb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {product.images.length > 1 && (
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.images[1]}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          {product.compareAtPrice && (
            <span className="absolute top-3 left-3 bg-clay text-cream text-xs font-bold px-3 py-1 rounded-full">
              Sale
            </span>
          )}
          {!availableVariant.available && (
            <div className="absolute inset-0 bg-ink/60 flex items-center justify-center">
              <span className="text-cream font-semibold text-sm uppercase tracking-wider">
                Sold Out
              </span>
            </div>
          )}
        </div>
        <div className="px-1">
          <p className="text-xs text-ink-muted uppercase tracking-wider mb-1">
            {product.productType || product.category}
          </p>
          <h3 className="font-semibold text-ink text-sm mb-2 line-clamp-2 group-hover:text-clay transition-colors">
            {product.title}
          </h3>
          <div className="flex items-center gap-2">
            <span className="font-bold text-ink">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-sm text-ink-muted line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
