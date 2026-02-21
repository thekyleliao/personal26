"use client";

import { useEffect, useState } from "react";

const DISPLAY_TEXT = "KYLE LIAO";
const STUTTER_MS = 80;
const SCROLL_PAUSE_MS = 120;
const CYCLE_INTERVAL_MS = 5000;

type Phase = "boot" | "scroll" | "idle" | "clock";

function formatTime(date: Date): string {
  const h = date.getHours();
  const m = date.getMinutes();
  const s = date.getSeconds();
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export function LedDisplay({ size = "large" }: { size?: "large" | "small" }) {
  const [phase, setPhase] = useState<Phase>("boot");
  const [bootGlyph, setBootGlyph] = useState("--:--");
  const [visibleLength, setVisibleLength] = useState(0);
  const [clockTime, setClockTime] = useState<Date | null>(null);

  useEffect(() => {
    if (size === "small") {
      setPhase("idle");
      setVisibleLength(DISPLAY_TEXT.length);
      return;
    }

    // Boot: flicker digits then show "0.00" or similar
    const bootTimer = setTimeout(() => {
      let t = 0;
      const bootInterval = setInterval(() => {
        t += 1;
        setBootGlyph(
          ["88:88", "--:--", "00.00", "-.-.", "0.00", "READY"][t % 6]
        );
        if (t >= 8) {
          clearInterval(bootInterval);
          setPhase("scroll");
          setBootGlyph("");
        }
      }, 120);
      return () => clearInterval(bootInterval);
    }, 400);

    return () => clearTimeout(bootTimer);
  }, [size]);

  useEffect(() => {
    if (phase !== "scroll" || size !== "large") return;

    // Stuttered scroll: reveal one character at a time with small pauses
    let index = 0;
    const advance = () => {
      if (index <= DISPLAY_TEXT.length) {
        setVisibleLength(index);
        index += 1;
        const delay =
          index <= DISPLAY_TEXT.length
            ? STUTTER_MS + Math.random() * 40
            : SCROLL_PAUSE_MS;
        setTimeout(advance, delay);
      } else {
        setPhase("idle");
      }
    };
    const startScroll = setTimeout(advance, 200);
    return () => clearTimeout(startScroll);
  }, [phase, size]);

  // After 5s in idle, switch to clock; after 5s in clock, switch back to name (scroll)
  useEffect(() => {
    if (size !== "large") return;

    if (phase === "idle") {
      const t = setTimeout(() => {
        setPhase("clock");
        setClockTime(new Date());
      }, CYCLE_INTERVAL_MS);
      return () => clearTimeout(t);
    }

    if (phase === "clock") {
      const t = setTimeout(() => {
        setPhase("scroll");
        setVisibleLength(0);
      }, CYCLE_INTERVAL_MS);
      return () => clearTimeout(t);
    }
  }, [phase, size]);

  // Update clock every second when in clock phase
  useEffect(() => {
    if (phase !== "clock") return;
    setClockTime(new Date());
    const interval = setInterval(() => setClockTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, [phase]);

  const isLarge = size === "large";
  const displayValue =
    phase === "boot"
      ? bootGlyph
      : phase === "clock" && clockTime
        ? formatTime(clockTime)
        : DISPLAY_TEXT.slice(0, visibleLength);

  return (
    <div
      className={`
        relative overflow-hidden rounded border border-gold/30 bg-[#0d0d0d]
        ${isLarge ? "p-4 sm:p-6" : "p-1.5 sm:p-2"}
      `}
    >
      <div className="crt-scanlines" aria-hidden />
      <div
        className="relative font-mono font-bold tracking-[0.2em] text-gold text-center select-none"
        style={{
          fontSize: isLarge ? "clamp(1.1rem, 5.5vw, 2.75rem)" : "clamp(0.55rem, 2.2vw, 0.85rem)",
        }}
      >
        {displayValue || "\u00A0"}
      </div>
    </div>
  );
}
