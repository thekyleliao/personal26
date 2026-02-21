"use client";

import Image from "next/image";

export function SectionCard({
  id,
  title,
  imageSrc,
  children,
}: {
  id: string;
  title: string;
  imageSrc?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="relative rounded-lg bg-matte-black/60 p-4 sm:p-6 md:p-8 min-w-0"
    >
      <div className="crt-scanlines" aria-hidden />
      <div className="relative overflow-hidden bg-slate-800/50 aspect-video flex items-center justify-center">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 672px"
          />
        ) : (
          <span className="font-mono text-xs text-slate-500 uppercase tracking-wider">
            Photo
          </span>
        )}
      </div>
      <h2 className="relative font-mono text-lg font-semibold tracking-wider text-gold mt-4 mb-4">
        {title}
      </h2>
      <div className="relative text-slate-light text-base leading-relaxed">
        {children}
      </div>
    </section>
  );
}
