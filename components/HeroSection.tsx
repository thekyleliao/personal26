"use client";

import { useDocked } from "./ScrollContext";
import { RadioUnit } from "./RadioUnit";

export function HeroSection() {
  const docked = useDocked();

  return (
    <section
      className={`
        relative flex min-h-[100vh] flex-col items-center justify-center bg-matte-black transition-all duration-500 overflow-hidden
        ${docked ? "opacity-0 pointer-events-none h-0 min-h-0 overflow-hidden" : "opacity-100"}
      `}
      aria-label="Hero"
    >
      <div className="hero-gold-fuzz absolute inset-0 pointer-events-none" aria-hidden />
      <div className="relative flex flex-col items-center justify-center w-full max-w-full scale-100 sm:scale-105 md:scale-110 lg:scale-[1.15] px-2 sm:px-4">
        <RadioUnit size="large" />
        <p className="tagline-breathe mt-6 text-center font-mono text-sm sm:text-base md:text-lg text-gold tracking-wide max-w-[90vw]">
          Born to Build, Forced to Engineer.
        </p>
        <p className="mt-2 font-mono text-sm text-slate-light tracking-widest uppercase">
          Live laugh liao
        </p>
      </div>
    </section>
  );
}
