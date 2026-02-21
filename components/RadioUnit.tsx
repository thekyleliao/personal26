"use client";

import { LedDisplay } from "./LedDisplay";

export function RadioUnit({
  size = "large",
}: {
  size?: "large" | "small";
}) {
  const isLarge = size === "large";

  return (
    <div
      className={`
        relative rounded-xl border border-gold/25 bg-slate-800/90 min-w-0
        ${isLarge ? "p-4 sm:p-6 md:p-10 w-[min(88vw,340px)] sm:w-[min(92vw,420px)] md:w-[min(94vw,560px)] max-w-full" : "p-2 sm:p-3 w-[min(180px,40vw)] sm:w-[min(200px,36vw)]"}
      `}
    >
      <LedDisplay size={size} />
    </div>
  );
}
