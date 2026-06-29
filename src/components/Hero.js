// "use client";

// export default function Hero() {
//   return (
//     <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
//       {/* Signature horizon-drift background */}
//       <div className="absolute inset-0 -z-10">
//         <div className="absolute inset-0 bg-[var(--sand)]" />
//         <div
//           className="horizon-blob-a absolute -top-32 -left-24 w-[60vw] h-[60vw] rounded-full blur-3xl opacity-60"
//           style={{
//             background:
//               "radial-gradient(circle at 30% 30%, var(--sky), transparent 70%)",
//           }}
//         />
//         <div
//           className="horizon-blob-b absolute bottom-[-20%] right-[-10%] w-[55vw] h-[55vw] rounded-full blur-3xl opacity-50"
//           style={{
//             background:
//               "radial-gradient(circle at 60% 60%, var(--clay), transparent 70%)",
//           }}
//         />
//         <div
//           className="absolute inset-x-0 bottom-0 h-[40%]"
//           style={{
//             background:
//               "linear-gradient(to top, var(--sand) 0%, transparent 100%)",
//           }}
//         />
//       </div>

//       <div className="relative max-w-6xl mx-auto px-6 md:px-10 w-full">
//         <div className="max-w-3xl">
//           <p
//             className="hero-rise text-sm md:text-base font-semibold tracking-[0.25em] uppercase text-[var(--clay-deep)] mb-6"
//             style={{ animationDelay: "0.05s" }}
//           >
//             Coastal everyday clothing
//           </p>

//           <h1
//             className="hero-rise font-[var(--font-display)] text-[15vw] md:text-[6.2rem] leading-[0.95] tracking-tight text-[var(--marine-deep)]"
//             style={{ animationDelay: "0.15s" }}
//           >
//             Dress like
//             <br />
//             <span className="italic text-[var(--clay)]">low tide.</span>
//           </h1>

//           <p
//             className="hero-rise mt-8 text-lg md:text-xl text-[var(--ink)]/80 max-w-xl leading-relaxed"
//             style={{ animationDelay: "0.3s" }}
//           >
//             Linen shirts, sand-washed knits and easy layers, designed on the
//             shoreline and made to move between sea and city. Small batches,
//             honest fabric, ordered straight from a chat.
//           </p>

//           <div
//             className="hero-rise mt-10 flex flex-wrap items-center gap-4"
//             style={{ animationDelay: "0.45s" }}
//           >
//             <a
//               href="#shop"
//               className="btn-shimmer bg-[var(--marine)] text-[var(--sand)] font-semibold px-8 py-4 rounded-full hover:bg-[var(--marine-deep)] transition-colors text-[15px]"
//             >
//               Browse the collection
//             </a>
//             <a
//               href="#reviews"
//               className="font-semibold px-8 py-4 rounded-full border border-[var(--marine)]/30 text-[var(--marine-deep)] hover:bg-[var(--marine)]/10 transition-colors text-[15px]"
//             >
//               Read reviews
//             </a>
//           </div>
//         </div>
//       </div>

//       <div className="scroll-cue absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--marine-deep)]/60">
//         <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
//         <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
//           <path
//             d="M8 1v18m0 0l-5-5m5 5l5-5"
//             stroke="currentColor"
//             strokeWidth="1.5"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//         </svg>
//       </div>
//     </section>
//   );
// }
"use client";

export default function Hero() {
  return (
    // <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
    //   {/* Signature horizon-drift background */}
    //   <div className="absolute inset-0 -z-10">
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Signature horizon-drift background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[var(--sand)]" />
        <div
          className="horizon-blob-a absolute -top-32 -left-24 w-[60vw] h-[60vw] rounded-full blur-3xl opacity-60"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, var(--sky), transparent 70%)",
          }}
        />
        <div
          className="horizon-blob-b absolute bottom-[-20%] right-[-10%] w-[55vw] h-[55vw] rounded-full blur-3xl opacity-50"
          style={{
            background:
              "radial-gradient(circle at 60% 60%, var(--clay), transparent 70%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[40%]"
          style={{
            background:
              "linear-gradient(to top, var(--sand) 0%, transparent 100%)",
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 w-full">
        <div className="max-w-3xl">
          <p
            className="hero-rise text-sm md:text-base font-semibold tracking-[0.25em] uppercase text-[var(--clay-deep)] mb-6"
            style={{ animationDelay: "0.05s" }}
          >
            Coastal everyday clothing
          </p>

          <h1
            className="hero-rise font-[var(--font-display)] text-[15vw] md:text-[6.2rem] leading-[0.95] tracking-tight text-[var(--marine-deep)]"
            style={{ animationDelay: "0.15s" }}
          >
            Dress like
            <br />
            <span className="italic text-[var(--clay)]">low tide.</span>
          </h1>

          <p
            className="hero-rise mt-8 text-lg md:text-xl text-[var(--ink)]/80 max-w-xl leading-relaxed"
            style={{ animationDelay: "0.3s" }}
          >
            Linen shirts, sand-washed knits and easy layers, designed on the
            shoreline and made to move between sea and city. Small batches,
            honest fabric, ordered straight from a chat.
          </p>

          <div
            className="hero-rise mt-10 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "0.45s" }}
          >
            <a
              href="#shop"
              className="btn-shimmer bg-[var(--marine)] text-[var(--sand)] font-semibold px-8 py-4 rounded-full hover:bg-[var(--marine-deep)] transition-colors text-[15px]"
            >
              Browse the collection
            </a>
            <a
              href="#reviews"
              className="font-semibold px-8 py-4 rounded-full border border-[var(--marine)]/30 text-[var(--marine-deep)] hover:bg-[var(--marine)]/10 transition-colors text-[15px]"
            >
              Read reviews
            </a>
          </div>
        </div>
      </div>

      <a
        href="#shop"
        aria-label="Scroll to the collection"
        className="scroll-cue absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--marine-deep)]/60 hover:text-[var(--marine-deep)] transition-colors cursor-pointer"
      >
        <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <path
            d="M8 1v18m0 0l-5-5m5 5l5-5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </section>
  );
}
