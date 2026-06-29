"use client";

import Reveal from "./Reveal";

const STEPS = [
  {
    title: "Pick your piece",
    body: "Browse the edit and choose what you'd wear first — every product card shows fit notes and price up front.",
  },
  {
    title: "Tap order on WhatsApp",
    body: "Choose your size and quantity, then we open a chat already filled in with your order — nothing to retype.",
  },
  {
    title: "Confirm with us directly",
    body: "Our team replies personally to confirm sizing, payment and delivery — the same way you'd order from a friend.",
  },
];

export default function WhatsAppFeature() {
  return (
    <section className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.25em] uppercase text-[var(--clay-deep)] mb-4">
              No carts, no checkouts
            </p>
            <h2 className="font-[var(--font-display)] text-4xl md:text-5xl text-[var(--marine-deep)] leading-tight mb-6">
              Order the way you'd
              <span className="italic text-[var(--clay)]"> message a friend.</span>
            </h2>
            <p className="text-[var(--ink)]/75 leading-relaxed max-w-lg">
              Every piece on Marina is one tap away from a real conversation.
              No accounts, no abandoned carts — just a quick chat with someone
              who can answer your questions and get your order moving.
            </p>
          </Reveal>

          <div className="flex flex-col gap-6">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={(i % 4) + 1}>
                <div className="flex gap-5 items-start bg-white/60 border border-black/5 rounded-2xl p-6">
                  <div className="shrink-0 w-11 h-11 rounded-full bg-[var(--marine)] text-[var(--sand)] flex items-center justify-center font-[var(--font-display)] text-lg">
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--marine-deep)] mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[var(--ink)]/70 leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
