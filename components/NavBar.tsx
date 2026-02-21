"use client";

import Link from "next/link";
import { useDocked } from "./ScrollContext";
import { RadioUnit } from "./RadioUnit";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#writing", label: "Writing" },
];

export function NavBar() {
  const docked = useDocked();

  if (!docked) return null;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-3 sm:px-4 py-2 bg-matte-black/95 border-b border-gold/20 backdrop-blur-sm transition-all duration-300 min-w-0">
      <Link href="#" className="flex-shrink-0" aria-label="Home">
        <RadioUnit size="small" />
      </Link>
      <nav className="flex items-center gap-4 sm:gap-6 md:gap-8 shrink-0">
        {LINKS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="font-mono text-sm text-slate-light hover:text-gold transition-colors"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
