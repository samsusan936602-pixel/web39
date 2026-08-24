"use client";

import { useCartStore } from "@/lib/store";
import { CheckCircle, XCircle, Info, X } from "lucide-react";

export default function Toast() {
  const toasts = useCartStore((s) => s.toasts);
  const removeToast = useCartStore((s) => s.removeToast);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-[100] space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg animate-slide-in-right max-w-sm ${
            toast.type === "success"
              ? "bg-sage text-cream"
              : toast.type === "error"
              ? "bg-clay text-cream"
              : "bg-ink text-cream"
          }`}
        >
          {toast.type === "success" && <CheckCircle className="w-5 h-5 flex-shrink-0" />}
          {toast.type === "error" && <XCircle className="w-5 h-5 flex-shrink-0" />}
          {toast.type === "info" && <Info className="w-5 h-5 flex-shrink-0" />}
          <p className="text-sm font-medium flex-1">{toast.message}</p>
          <button onClick={() => removeToast(toast.id)} className="text-cream/70 hover:text-cream">
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
