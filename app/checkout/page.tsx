"use client";

import { useEffect, useRef, useState } from "react";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, ChevronRight, LockKeyhole } from "lucide-react";
import PaymentIcons from "@/components/payment/PaymentIcons";

const checkoutSteps = ["Contact", "Shipping", "Payment", "Review"];

const formatCardNumber = (value: string) =>
  value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();

const formatCardExpiry = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
};

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.getSubtotal());
  const clearCart = useCartStore((s) => s.clearCart);
  const router = useRouter();

  const [step, setStep] = useState(1);
  const checkoutFormRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
    phone: "",
    cardHolder: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    billingSameAsShipping: true,
  });

  const shipping = subtotal >= siteConfig.shipping.freeThreshold ? 0 : siteConfig.shipping.flatRate;
  const total = subtotal + shipping;
  const lastFour = form.cardNumber.replace(/\D/g, "").slice(-4);

  useEffect(() => {
    if (step > 1) {
      checkoutFormRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [step]);

  if (items.length === 0) {
    return (
      <div className="bg-cream min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold font-display text-ink mb-4">Your cart is empty</h1>
          <Link href="/shop" className="text-clay font-semibold hover:text-clay-dark">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < checkoutSteps.length) {
      setStep(step + 1);
      return;
    }

    const orderId = `KH-${Date.now().toString(36).toUpperCase()}`;
    setForm((prev) => ({
      ...prev,
      cardHolder: "",
      cardNumber: "",
      cardExpiry: "",
      cardCvc: "",
    }));
    clearCart();
    router.push(`/checkout/confirmation?orderId=${orderId}`);
  };

  const updateForm = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-cream min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold font-display text-ink mb-8">Checkout</h1>

        <ol className="flex flex-wrap items-center gap-x-3 gap-y-3 mb-8" aria-label="Checkout steps">
          {checkoutSteps.map((label, idx) => {
            const stepNum = idx + 1;
            return (
              <li key={label} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    step >= stepNum ? "bg-clay text-cream" : "bg-sand text-ink-muted"
                  }`}
                >
                  {step > stepNum ? <Check className="w-4 h-4" /> : stepNum}
                </div>
                <span className={`text-sm font-medium ${step >= stepNum ? "text-ink" : "text-ink-muted"}`}>
                  {label}
                </span>
                {idx < checkoutSteps.length - 1 && <ChevronRight className="w-4 h-4 text-ink-muted" />}
              </li>
            );
          })}
        </ol>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form ref={checkoutFormRef} onSubmit={handleSubmit} className="scroll-mt-24 bg-white rounded-2xl p-6 space-y-4">
              {step === 1 && (
                <>
                  <h2 className="text-lg font-bold font-display text-ink mb-4">Contact Information</h2>
                  <div>
                    <label htmlFor="checkout-email" className="text-sm font-medium text-ink mb-1 block">Email Address</label>
                    <input id="checkout-email" type="email" autoComplete="email" required value={form.email} onChange={(e) => updateForm("email", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors" placeholder="you@example.com" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="checkout-first-name" className="text-sm font-medium text-ink mb-1 block">First Name</label>
                      <input id="checkout-first-name" type="text" autoComplete="given-name" required value={form.firstName} onChange={(e) => updateForm("firstName", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors" />
                    </div>
                    <div>
                      <label htmlFor="checkout-last-name" className="text-sm font-medium text-ink mb-1 block">Last Name</label>
                      <input id="checkout-last-name" type="text" autoComplete="family-name" required value={form.lastName} onChange={(e) => updateForm("lastName", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="checkout-phone" className="text-sm font-medium text-ink mb-1 block">Phone Number</label>
                    <input id="checkout-phone" type="tel" autoComplete="tel" required value={form.phone} onChange={(e) => updateForm("phone", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors" />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="text-lg font-bold font-display text-ink mb-4">Shipping Address</h2>
                  <div>
                    <label htmlFor="checkout-address" className="text-sm font-medium text-ink mb-1 block">Street Address</label>
                    <input id="checkout-address" type="text" autoComplete="street-address" required value={form.address} onChange={(e) => updateForm("address", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="checkout-apartment" className="text-sm font-medium text-ink mb-1 block">Apartment, suite, etc. (optional)</label>
                    <input id="checkout-apartment" type="text" autoComplete="address-line2" value={form.apartment} onChange={(e) => updateForm("apartment", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="checkout-city" className="text-sm font-medium text-ink mb-1 block">City</label>
                      <input id="checkout-city" type="text" autoComplete="address-level2" required value={form.city} onChange={(e) => updateForm("city", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors" />
                    </div>
                    <div>
                      <label htmlFor="checkout-state" className="text-sm font-medium text-ink mb-1 block">State</label>
                      <input id="checkout-state" type="text" autoComplete="address-level1" required value={form.state} onChange={(e) => updateForm("state", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="checkout-zip" className="text-sm font-medium text-ink mb-1 block">ZIP Code</label>
                      <input id="checkout-zip" type="text" autoComplete="postal-code" required value={form.zip} onChange={(e) => updateForm("zip", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors" />
                    </div>
                    <div>
                      <label htmlFor="checkout-country" className="text-sm font-medium text-ink mb-1 block">Country</label>
                      <select id="checkout-country" value={form.country} onChange={(e) => updateForm("country", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors">
                        <option>United States</option>
                        <option>Canada</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-lg font-bold font-display text-ink">Payment</h2>
                      <p className="text-sm text-ink-muted mt-1">Enter your card details to continue.</p>
                    </div>
                    <PaymentIcons />
                  </div>
                  <div>
                    <label htmlFor="checkout-cardholder" className="text-sm font-medium text-ink mb-1 block">Name on Card</label>
                    <input id="checkout-cardholder" type="text" autoComplete="cc-name" required value={form.cardHolder} onChange={(e) => updateForm("cardHolder", e.target.value)} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors" placeholder="Full name" />
                  </div>
                  <div>
                    <label htmlFor="checkout-card-number" className="text-sm font-medium text-ink mb-1 block">Card Number</label>
                    <input id="checkout-card-number" type="text" inputMode="numeric" autoComplete="cc-number" pattern="[0-9 ]{15,23}" required value={form.cardNumber} onChange={(e) => updateForm("cardNumber", formatCardNumber(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors" placeholder="1234 5678 9012 3456" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="checkout-card-expiry" className="text-sm font-medium text-ink mb-1 block">Expiry Date</label>
                      <input id="checkout-card-expiry" type="text" inputMode="numeric" autoComplete="cc-exp" pattern="[0-9]{2}/[0-9]{2}" required value={form.cardExpiry} onChange={(e) => updateForm("cardExpiry", formatCardExpiry(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors" placeholder="MM/YY" />
                    </div>
                    <div>
                      <label htmlFor="checkout-card-cvc" className="text-sm font-medium text-ink mb-1 block">CVC</label>
                      <input id="checkout-card-cvc" type="text" inputMode="numeric" autoComplete="cc-csc" pattern="[0-9]{3,4}" required value={form.cardCvc} onChange={(e) => updateForm("cardCvc", e.target.value.replace(/\D/g, "").slice(0, 4))} className="w-full px-4 py-3 rounded-xl border border-sand focus:border-clay focus:outline-none transition-colors" placeholder="123" />
                    </div>
                  </div>
                  <label className="flex items-center gap-3 rounded-xl bg-sand/50 px-4 py-3 text-sm text-ink cursor-pointer">
                    <input type="checkbox" checked={form.billingSameAsShipping} onChange={(e) => setForm((prev) => ({ ...prev, billingSameAsShipping: e.target.checked }))} className="h-4 w-4 accent-clay" />
                    Billing address is the same as shipping
                  </label>
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
                    <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                    This checkout demo does not transmit or save card details. A live store must use a PCI-compliant payment provider.
                  </p>
                </>
              )}

              {step === 4 && (
                <>
                  <h2 className="text-lg font-bold font-display text-ink mb-4">Review Your Order</h2>
                  <div className="space-y-3 mb-6">
                    <div className="bg-sand/50 rounded-xl p-4">
                      <p className="text-sm font-semibold text-ink mb-1">Contact</p>
                      <p className="text-sm text-ink-muted">{form.email} &middot; {form.phone}</p>
                    </div>
                    <div className="bg-sand/50 rounded-xl p-4">
                      <p className="text-sm font-semibold text-ink mb-1">Ship To</p>
                      <p className="text-sm text-ink-muted">{form.firstName} {form.lastName}<br />{form.address} {form.apartment}<br />{form.city}, {form.state} {form.zip}<br />{form.country}</p>
                    </div>
                    <div className="bg-sand/50 rounded-xl p-4">
                      <p className="text-sm font-semibold text-ink mb-1">Payment Method</p>
                      <p className="text-sm text-ink-muted">Card ending in {lastFour || "••••"}</p>
                    </div>
                    <div className="bg-sand/50 rounded-xl p-4">
                      <p className="text-sm font-semibold text-ink mb-2">Items</p>
                      {items.map((item) => (
                        <div key={`${item.product.id}-${item.variant.id}`} className="flex justify-between gap-4 text-sm py-1">
                          <span className="text-ink-muted">{item.product.title} &times; {item.quantity}</span>
                          <span className="font-medium shrink-0">{formatPrice(item.variant.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div className="flex gap-3 pt-2">
                {step > 1 && <button type="button" onClick={() => setStep(step - 1)} className="px-6 py-3 rounded-xl border border-sand text-ink font-semibold hover:bg-sand transition-colors">Back</button>}
                <button type="submit" className="flex-1 bg-clay hover:bg-clay-dark text-cream font-semibold py-3 rounded-xl transition-colors">
                  {step === checkoutSteps.length ? "Place Order" : "Continue"}
                </button>
              </div>
            </form>
          </div>

          <aside>
            <div className="bg-white rounded-2xl p-6 sticky top-20">
              <h2 className="text-lg font-bold font-display text-ink mb-4">Order Summary</h2>
              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.product.id}-${item.variant.id}`} className="flex gap-3 text-sm">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-sand flex-shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.product.images[0]} alt={item.product.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-ink font-medium truncate">{item.product.title}</p>
                      <p className="text-ink-muted text-xs">{item.variant.title} &times; {item.quantity}</p>
                    </div>
                    <p className="font-medium">{formatPrice(item.variant.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-sand pt-4 space-y-2">
                <div className="flex justify-between text-sm"><span className="text-ink-muted">Subtotal</span><span className="font-semibold">{formatPrice(subtotal)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-ink-muted">Shipping</span><span className="font-semibold">{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
                <div className="flex justify-between border-t border-sand pt-2"><span className="font-bold text-ink">Total</span><span className="font-bold text-clay text-xl">{formatPrice(total)}</span></div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
