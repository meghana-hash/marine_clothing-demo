"use client";

const ACCENT_GRADIENTS = {
  sand: "linear-gradient(135deg, #fff1e7 0%, #f4ddc8 100%)",
  sky: "linear-gradient(135deg, #d9e9f4 0%, #b5d2e6 100%)",
  marine: "linear-gradient(135deg, #3f7798 0%, #326080 100%)",
  clay: "linear-gradient(135deg, #9a6843 0%, #805232 100%)",
};

const ACCENT_TEXT = {
  sand: "var(--clay-deep)",
  sky: "var(--marine-deep)",
  marine: "var(--sand)",
  clay: "var(--sand)",
};

export default function ProductCard({ product, onOrder }) {
  const accent = product.accent && ACCENT_GRADIENTS[product.accent] ? product.accent : "sand";

  return (
    <div className="product-card group flex flex-col rounded-3xl overflow-hidden bg-white/60 border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_24px_48px_-12px_rgba(50,96,128,0.25)]">
      <div
        className="relative aspect-[4/5] w-full overflow-hidden"
        style={{ background: ACCENT_GRADIENTS[accent] }}
      >
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center px-8 text-center font-[var(--font-display)] italic text-2xl"
            style={{ color: ACCENT_TEXT[accent] }}
          >
            {product.name}
          </div>
        )}
        <div className="absolute top-4 left-4 bg-[var(--sand)]/90 text-[var(--marine-deep)] text-xs font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full">
          {product.price}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-6 gap-3">
        <h3 className="font-[var(--font-display)] text-xl text-[var(--marine-deep)]">
          {product.name}
        </h3>
        <p className="text-sm text-[var(--ink)]/70 leading-relaxed flex-1">
          {product.description}
        </p>
        <button
          type="button"
          onClick={() => onOrder(product)}
          className="btn-shimmer mt-2 inline-flex items-center justify-center gap-2 bg-[var(--marine)] text-[var(--sand)] font-semibold text-sm px-5 py-3 rounded-full hover:bg-[var(--marine-deep)] transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.94.56 3.76 1.53 5.32L2 22l4.94-1.6a9.86 9.86 0 0 0 5.1 1.39c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.78 14.02c-.24.68-1.4 1.32-1.93 1.4-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.58-.36.78-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2 .9 2.15.07.15.12.33.02.52-.1.19-.16.31-.31.48-.15.17-.3.32-.43.43-.14.12-.29.25-.13.55.16.31.71 1.31 1.55 2.13 1.07 1.04 1.99 1.41 2.34 1.57.35.16.55.13.75-.06.21-.21.86-.95 1.09-1.27.23-.32.46-.27.76-.16.31.1 1.95.87 2.28 1.03.34.16.56.24.64.38.08.13.08.78-.16 1.46Z" />
          </svg>
          Order on WhatsApp
        </button>
      </div>
    </div>
  );
}
