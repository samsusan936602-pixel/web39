"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookie-accepted");
    if (!accepted) {
      setShow(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-accepted", "true");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="mx-auto max-w-5xl bg-ink text-cream rounded-2xl shadow-2xl p-6 flex flex-col sm:flex-row items-center gap-4 animate-fade-in-up">
        <p className="text-sm text-cream/80 flex-1">
          We use cookies to enhance your browsing experience and analyze site traffic. By
          clicking &quot;Got it&quot;, you consent to our use of cookies. See our{" "}
          <Link href="/policies/cookie" className="text-clay underline hover:text-clay-light">
            Cookie Policy
          </Link>
          .
        </p>
        <button
          onClick={handleAccept}
          className="bg-clay hover:bg-clay-dark text-cream font-semibold px-6 py-2.5 rounded-xl transition-colors whitespace-nowrap"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
