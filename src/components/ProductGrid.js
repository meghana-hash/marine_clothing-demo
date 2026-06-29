"use client";

import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

export default function ProductGrid({ products, onOrder }) {
  return (
    <section id="shop" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal className="max-w-2xl mb-14">
          <p className="text-sm font-semibold tracking-[0.25em] uppercase text-[var(--clay-deep)] mb-4">
            The collection
          </p>
          <h2 className="font-[var(--font-display)] text-4xl md:text-5xl text-[var(--marine-deep)] leading-tight">
            Pieces built for the
            <span className="italic text-[var(--clay)]"> shoreline </span>
            and beyond.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={(i % 3) + 1}>
              <ProductCard product={product} onOrder={onOrder} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
