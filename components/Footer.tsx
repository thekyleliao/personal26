"use client";

const LINKS = [
  { href: "https://www.linkedin.com/in/yk-kyleliao/", label: "LinkedIn" },
  { href: "https://x.com/thekyleliao", label: "X" },
  { href: "https://github.com/thekyleliao", label: "GitHub" },
  { href: "https://devpost.com/thekyleliao", label: "Devpost" },
];

export function Footer() {
  return (
    <footer className="border-t border-gold/20 py-6 sm:py-8 px-3 sm:px-4">
      <nav className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8">
        {LINKS.map(({ href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press font-mono text-sm text-slate-light hover:text-gold transition-colors rounded border border-gold/25 px-4 py-2"
          >
            {label}
          </a>
        ))}
      </nav>
      <p className="mt-6 text-center font-mono text-xs text-slate-500">
        Live laugh liao · Last updated 2/16/26
      </p>
    </footer>
  );
}
