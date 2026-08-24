type PaymentBadgeProps = {
  label: string;
  src: string;
};

function PaymentBadge({ label, src }: PaymentBadgeProps) {
  return (
    <span
      role="img"
      aria-label={label}
      className="flex h-8 w-[52px] shrink-0 items-center justify-center rounded-lg border border-[#D9D0C2] bg-white px-2 shadow-[0_1px_1px_rgba(24,22,18,0.08)]"
    >
      {/* Local SVG assets keep payment marks sharp without external requests. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="h-4 w-full object-contain" />
    </span>
  );
}

const paymentMethods: PaymentBadgeProps[] = [
  { label: "Visa", src: "/images/payment/visa.svg" },
  { label: "Mastercard", src: "/images/payment/mastercard.svg" },
  { label: "American Express", src: "/images/payment/american-express.svg" },
  { label: "PayPal", src: "/images/payment/paypal.svg" },
  { label: "Apple Pay", src: "/images/payment/apple-pay.svg" },
  { label: "Google Pay", src: "/images/payment/google-pay.svg" },
  { label: "Discover", src: "/images/payment/discover.svg" },
];

export default function PaymentIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
      {paymentMethods.map((method) => (
        <PaymentBadge key={method.label} {...method} />
      ))}
    </div>
  );
}
