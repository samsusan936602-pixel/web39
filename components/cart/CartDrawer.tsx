"use client";

import { useCartStore } from "@/lib/store";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export default function CartDrawer() {
  const isOpen = useCartStore((s) => s.isCartOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.getSubtotal());

  if (!isOpen) return null;

  const remaining = siteConfig.shipping.freeThreshold - subtotal;
  const progress = Math.min((subtotal / siteConfig.shipping.freeThreshold) * 100, 100);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={closeCart} />
      <div className="relative bg-cream rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] flex flex-col mx-4 animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-sand">
          <h2 className="text-xl font-bold font-display">Your Cart</h2>
          <button onClick={closeCart} className="text-ink-muted hover:text-ink transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="px-6 py-3 bg-sand/50">
          {remaining > 0 ? (
            <p className="text-sm text-ink-muted mb-2">
              Add <span className="font-semibold text-clay">{formatPrice(remaining)}</span> for free shipping
            </p>
          ) : (
            <p className="text-sm text-sage font-medium mb-2">You&apos;ve unlocked free shipping!</p>
          )}
          <div className="w-full h-2 bg-sand rounded-full overflow-hidden">
            <div
              className="h-full bg-clay rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 mx-auto text-sand mb-4" />
              <p className="text-ink-muted mb-4">Your cart is empty</p>
              <button
                onClick={closeCart}
                className="bg-clay hover:bg-clay-dark text-cream font-semibold px-6 py-2.5 rounded-xl transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.variant.id}`}
                className="flex gap-4 bg-white rounded-xl p-3"
              >
                {/* Image */}
                <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-sand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.product.images[0]}
                    alt={item.product.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-ink truncate">
                    {item.product.title}
                  </h3>
                  <p className="text-xs text-ink-muted">{item.variant.title}</p>
                  <p className="text-sm font-bold text-clay mt-1">
                    {formatPrice(item.variant.price)}
                  </p>

                  {/* Quantity */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.variant.id, item.quantity - 1)
                      }
                      className="w-7 h-7 rounded-lg bg-sand hover:bg-sand-dark flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-semibold w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.variant.id, item.quantity + 1)
                      }
                      className="w-7 h-7 rounded-lg bg-sand hover:bg-sand-dark flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => removeItem(item.product.id, item.variant.id)}
                      className="ml-auto text-xs text-ink-muted hover:text-clay transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-sand p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-ink-muted">Subtotal</span>
              <span className="text-xl font-bold text-ink">{formatPrice(subtotal)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block text-center bg-clay hover:bg-clay-dark text-cream font-semibold py-3 rounded-xl transition-colors"
            >
              Checkout
            </Link>
            <button
              onClick={closeCart}
              className="block w-full text-center text-sm text-ink-muted hover:text-ink transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
