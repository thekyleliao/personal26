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
        relative rounded-xl border border-gold/25 bg-slate-800/90
        ${isLarge ? "p-6 sm:p-10 w-[min(96vw,560px)]" : "p-2 sm:p-3 w-[min(200px,36vw)]"}
      `}
    >
      <LedDisplay size={size} />
    </div>
  );
}
