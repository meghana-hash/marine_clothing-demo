"use client";

import Reveal from "./Reveal";

function ReviewCard({ review }) {
  return (
    <div className="shrink-0 w-[320px] md:w-[380px] bg-white/70 border border-black/5 rounded-3xl p-7 mx-3">
      <div className="flex gap-1 mb-4 text-[var(--clay)]">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.27 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>
      <p className="text-[var(--ink)]/85 leading-relaxed mb-5">&ldquo;{review.review}&rdquo;</p>
      <p className="font-[var(--font-display)] text-[var(--marine-deep)]">— {review.name}</p>
    </div>
  );
}

export default function Reviews({ reviews }) {
  const doubled = [...reviews, ...reviews];

  return (
    <section
      id="reviews"
      className="relative py-28 md:py-36 bg-[var(--sky)]/30 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 mb-14">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.25em] uppercase text-[var(--clay-deep)] mb-4">
            From our customers
          </p>
          <h2 className="font-[var(--font-display)] text-4xl md:text-5xl text-[var(--marine-deep)] leading-tight">
            Worn, washed and
            <span className="italic text-[var(--clay)]"> loved again.</span>
          </h2>
        </Reveal>
      </div>

      <div className="marquee-pause relative">
        <div className="marquee-track flex w-max">
          {doubled.map((review, i) => (
            <ReviewCard key={`${review.id}-${i}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
