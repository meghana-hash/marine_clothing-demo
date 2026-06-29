"use client";

import { WHATSAPP_NUMBER } from "@/lib/whatsapp";
import Reveal from "./Reveal";

export default function Footer() {
  const chatLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Marina! I have a question about your collection."
  )}`;

  return (
    <footer
      id="contact"
      className="relative bg-[var(--marine-deep)] text-[var(--sand)] pt-24 pb-10"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal className="max-w-2xl mb-14">
          <p className="text-sm font-semibold tracking-[0.25em] uppercase text-[var(--sky)] mb-4">
            Say hello
          </p>
          <h2 className="font-[var(--font-display)] text-4xl md:text-5xl leading-tight mb-6">
            Questions before you
            <span className="italic"> order?</span>
          </h2>
          <p className="text-[var(--sand)]/75 leading-relaxed mb-8 max-w-md">
            Sizing, fabric, delivery timelines — message us directly and
            we'll get back to you the same day.
          </p>
          <a
            href={chatLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer inline-flex items-center gap-2 bg-[var(--sand)] text-[var(--marine-deep)] font-semibold px-7 py-4 rounded-full hover:bg-white transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.94.56 3.76 1.53 5.32L2 22l4.94-1.6a9.86 9.86 0 0 0 5.1 1.39c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.78 14.02c-.24.68-1.4 1.32-1.93 1.4-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.58-.36.78-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2 .9 2.15.07.15.12.33.02.52-.1.19-.16.31-.31.48-.15.17-.3.32-.43.43-.14.12-.29.25-.13.55.16.31.71 1.31 1.55 2.13 1.07 1.04 1.99 1.41 2.34 1.57.35.16.55.13.75-.06.21-.21.86-.95 1.09-1.27.23-.32.46-.27.76-.16.31.1 1.95.87 2.28 1.03.34.16.56.24.64.38.08.13.08.78-.16 1.46Z" />
            </svg>
            Message us on WhatsApp
          </a>
        </Reveal>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-10 border-t border-[var(--sand)]/15">
          <p className="font-[var(--font-display)] text-2xl">Marina</p>
          <p className="text-sm text-[var(--sand)]/55">
            © {new Date().getFullYear()} Marina. Made on the shoreline.
          </p>
        </div>
      </div>
    </footer>
  );
}
