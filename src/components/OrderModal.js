"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const SIZES = ["XS", "S", "M", "L", "XL"];

export default function OrderModal({ product, onClose }) {
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    // document.body.style.overflow = "hidden";
    if (product) document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  // }, [onClose]);
  }, [product, onClose]);


  if (!product) return null;

  function handleConfirm() {
    const link = buildWhatsAppLink({
      productName: product.name,
      price: product.price,
      size,
      quantity,
      note,
    });
    window.open(link, "_blank", "noopener,noreferrer");
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={`Order ${product.name}`}
    >
      <div
        className="absolute inset-0 bg-[var(--ink)]/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="modal-rise relative bg-[var(--sand)] w-full max-w-md rounded-3xl p-7 md:p-8 shadow-2xl border border-black/5">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 text-[var(--ink)]/50 hover:text-[var(--ink)] transition-colors"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--clay-deep)] mb-2">
          Order via WhatsApp
        </p>
        <h3 className="font-[var(--font-display)] text-2xl text-[var(--marine-deep)] mb-1">
          {product.name}
        </h3>
        <p className="text-[var(--marine)] font-semibold mb-6">{product.price}</p>

        <div className="mb-5">
          <label className="block text-sm font-medium text-[var(--ink)]/80 mb-2">
            Size
          </label>
          <div className="flex gap-2">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`w-11 h-11 rounded-full text-sm font-semibold border transition-colors ${
                  size === s
                    ? "bg-[var(--marine)] text-[var(--sand)] border-[var(--marine)]"
                    : "bg-white/60 text-[var(--ink)] border-black/10 hover:border-[var(--marine)]/50"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-[var(--ink)]/80 mb-2">
            Quantity
          </label>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-10 h-10 rounded-full border border-black/10 hover:border-[var(--marine)]/50 flex items-center justify-center text-lg"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 text-center font-semibold">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-10 h-10 rounded-full border border-black/10 hover:border-[var(--marine)]/50 flex items-center justify-center text-lg"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>

        <div className="mb-7">
          <label className="block text-sm font-medium text-[var(--ink)]/80 mb-2">
            Note (optional)
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            placeholder="Any preference — colour, fit, delivery address…"
            className="w-full rounded-xl border border-black/10 bg-white/60 px-4 py-3 text-sm resize-none focus:border-[var(--marine)]/50"
          />
        </div>

        <button
          type="button"
          onClick={handleConfirm}
          className="btn-shimmer w-full inline-flex items-center justify-center gap-2 bg-[var(--marine)] text-[var(--sand)] font-semibold px-6 py-4 rounded-full hover:bg-[var(--marine-deep)] transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.94.56 3.76 1.53 5.32L2 22l4.94-1.6a9.86 9.86 0 0 0 5.1 1.39c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.78 14.02c-.24.68-1.4 1.32-1.93 1.4-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.58-.36.78-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2 .9 2.15.07.15.12.33.02.52-.1.19-.16.31-.31.48-.15.17-.3.32-.43.43-.14.12-.29.25-.13.55.16.31.71 1.31 1.55 2.13 1.07 1.04 1.99 1.41 2.34 1.57.35.16.55.13.75-.06.21-.21.86-.95 1.09-1.27.23-.32.46-.27.76-.16.31.1 1.95.87 2.28 1.03.34.16.56.24.64.38.08.13.08.78-.16 1.46Z" />
          </svg>
          Continue to WhatsApp
        </button>
        <p className="text-xs text-center text-[var(--ink)]/50 mt-4">
          Opens a prefilled chat — nothing is charged here.
        </p>
      </div>
    </div>
  );
}
