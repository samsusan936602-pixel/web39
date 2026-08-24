"use client";

import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.getSubtotal());

  const shipping = subtotal >= siteConfig.shipping.freeThreshold || subtotal === 0 ? 0 : siteConfig.shipping.flatRate;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="bg-cream min-h-screen flex items-center justify-center">
        <div className="text-center px-4">
          <ShoppingBag className="w-20 h-20 mx-auto text-sand mb-6" />
          <h1 className="text-3xl font-bold font-display text-ink mb-4">Your cart is empty</h1>
          <p className="text-ink-muted mb-8">Looks like you haven&apos;t added anything yet.</p>
          <Link
            href="/shop"
            className="inline-block bg-clay hover:bg-clay-dark text-cream font-semibold px-8 py-4 rounded-xl transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold font-display text-ink mb-8">Shopping Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={`${item.product.id}-${item.variant.id}`}
                className="flex gap-4 bg-white rounded-2xl p-4"
              >
                <Link href={`/product/${item.product.slug}`} className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-sand">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.product.images[0]} alt={item.product.title} className="w-full h-full object-cover" />
                  </div>
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.product.slug}`}>
                    <h3 className="font-semibold text-ink hover:text-clay transition-colors">{item.product.title}</h3>
                  </Link>
                  <p className="text-sm text-ink-muted">{item.variant.title}</p>
                  <p className="text-lg font-bold text-clay mt-1">{formatPrice(item.variant.price)}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center border-2 border-sand rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.variant.id, item.quantity - 1)}
                        className="px-2 py-1 hover:bg-sand transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.variant.id, item.quantity + 1)}
                        className="px-2 py-1 hover:bg-sand transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id, item.variant.id)}
                      className="text-sm text-ink-muted hover:text-clay transition-colors flex items-center gap-1"
                    >
                      <X className="w-4 h-4" /> Remove
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-ink">{formatPrice(item.variant.price * item.quantity)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-2xl p-6 sticky top-20">
              <h2 className="text-lg font-bold font-display text-ink mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted">Subtotal</span>
                  <span className="font-semibold">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ink-muted">Shipping</span>
                  <span className="font-semibold">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                </div>
              </div>
              <div className="border-t border-sand pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="font-bold text-ink">Total</span>
                  <span className="font-bold text-clay text-xl">{formatPrice(total)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="block text-center bg-clay hover:bg-clay-dark text-cream font-semibold py-3 rounded-xl transition-colors"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/shop"
                className="block text-center text-sm text-ink-muted hover:text-ink mt-3"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
