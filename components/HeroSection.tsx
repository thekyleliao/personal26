"use client";

import { useDocked } from "./ScrollContext";
import { RadioUnit } from "./RadioUnit";

export function HeroSection() {
  const docked = useDocked();

  return (
    <section
      className={`
        relative flex min-h-[100vh] flex-col items-center justify-center bg-matte-black transition-all duration-500
        ${docked ? "opacity-0 pointer-events-none h-0 min-h-0 overflow-hidden" : "opacity-100"}
      `}
      aria-label="Hero"
    >
      <RadioUnit size="large" />
      <p className="tagline-breathe mt-8 text-center font-mono text-sm sm:text-base text-gold tracking-wide">
        Born to Build, Forced to Engineer.
      </p>
      <p className="mt-3 font-mono text-xs text-slate-light tracking-widest uppercase">
        Live laugh liao
      </p>
    </section>
  );
}
