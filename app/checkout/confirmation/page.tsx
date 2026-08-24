"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") || "KH-UNKNOWN";

  return (
    <div className="bg-cream min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="w-20 h-20 mx-auto bg-sage/20 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-sage" />
        </div>
        <h1 className="text-3xl font-bold font-display text-ink mb-4">Order Confirmed!</h1>
        <p className="text-ink-muted mb-2">
          Thank you for your purchase. Your order has been successfully placed.
        </p>
        <p className="text-sm text-ink-muted mb-8">
          Order Number: <span className="font-bold text-ink">{orderId}</span>
        </p>
        <p className="text-sm text-ink-muted mb-8">
          A confirmation email has been sent to your email address. You will receive
          tracking information once your order ships.
        </p>
        <div className="space-y-3">
          <Link
            href="/shop"
            className="block bg-clay hover:bg-clay-dark text-cream font-semibold py-3 rounded-xl transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="block text-sm text-ink-muted hover:text-ink transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-cream min-h-screen flex items-center justify-center">
          <div className="animate-pulse text-ink-muted">Loading...</div>
        </div>
      }
    >
      <ConfirmationContent />
    </Suspense>
  );
}
