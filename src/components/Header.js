"use client";

import { useRef, useState } from "react";

export default function Header({ onUnlockAdmin }) {
  const clickCount = useRef(0);
  const resetTimer = useRef(null);
  const [tap, setTap] = useState(false);

  function handleWordmarkClick() {
    clickCount.current += 1;
    setTap(true);
    setTimeout(() => setTap(false), 220);

    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => {
      clickCount.current = 0;
    }, 1800);

    if (clickCount.current >= 5) {
      clickCount.current = 0;
      onUnlockAdmin();
    }
  }

  return (
    <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-md bg-[var(--sand)]/80 border-b border-black/5">
      <div className="max-w-6xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <button
          type="button"
          onClick={handleWordmarkClick}
          className={`select-none font-[var(--font-display)] text-2xl md:text-3xl tracking-tight text-[var(--marine-deep)] cursor-default ${
            tap ? "tap-pulse" : ""
          }`}
          aria-label="Marina"
          title=" "
        >
          Marina
        </button>

        <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[var(--ink)]">
          <a href="#shop" className="hover:text-[var(--marine)] transition-colors">
            Shop
          </a>
          <a href="#reviews" className="hover:text-[var(--marine)] transition-colors">
            Reviews
          </a>
          <a href="#contact" className="hover:text-[var(--marine)] transition-colors">
            Contact
          </a>
        </nav>

        <a
          href="#shop"
          className="btn-shimmer text-sm font-semibold bg-[var(--marine)] text-[var(--sand)] px-5 py-2.5 rounded-full hover:bg-[var(--marine-deep)] transition-colors"
        >
          Shop the edit
        </a>
      </div>
    </header>
  );
}
