"use client";

import { useId } from "react";

/** Selo circular com texto girando (pausa no hover) — assinatura da Bernice adaptada. */
export default function RotatingBadge({
  text,
  href,
  size = 128,
  className = "",
}: {
  text: string;
  href: string;
  size?: number;
  className?: string;
}) {
  const id = useId();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`badge-spin-wrap block ${className}`}
      style={{ width: size, height: size }}
      aria-label="Abrir cardápio online"
      data-cursor
    >
      <span className="relative block size-full rounded-full bg-ninho shadow-[0_12px_40px_rgba(59,42,30,0.18)]">
        <svg viewBox="0 0 120 120" className="badge-spin absolute inset-0 size-full">
          <defs>
            <path id={id} d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
          </defs>
          <text className="fill-choco font-display" style={{ fontSize: 10, fontWeight: 700 }}>
            <textPath href={`#${id}`} textLength="275" lengthAdjust="spacingAndGlyphs">
              {text}
            </textPath>
          </text>
        </svg>
        <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-xl text-choco">
          ↗
        </span>
      </span>
    </a>
  );
}
