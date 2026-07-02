"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { footer, visita, links } from "@/content/site";
import { scrollToAnchor } from "@/lib/lenis";

/** Footer-monumento: o script "Bake" gigante revelado ao rolar, sobre chocolate. */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const giantRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.fromTo(
        giantRef.current,
        { clipPath: "inset(100% 0 0 0)", y: 80 },
        {
          clipPath: "inset(0% 0 0 0)",
          y: 0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 80%",
            end: "bottom bottom",
            scrub: 0.8,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div className="bg-cream">
      {/* cortina curva: do creme para o chocolate final */}
      <svg viewBox="0 0 1440 110" className="block w-full bg-cream" preserveAspectRatio="none" aria-hidden>
        <path d="M0,110 C 420,0 1020,0 1440,110 L1440,110 L0,110 Z" className="fill-choco" />
      </svg>

      <footer
        ref={ref}
        data-theme="dark"
        className="relative overflow-hidden bg-choco px-6 pb-10 pt-6 text-cream"
        aria-label="Rodapé"
      >
        <div className="mx-auto grid max-w-6xl gap-10 py-14 md:grid-cols-3">
          <nav aria-label="Navegação do rodapé">
            <h4 className="mb-4 text-xs uppercase tracking-[0.3em] text-cream/50">Navegue</h4>
            <ul className="space-y-2">
              {footer.nav.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToAnchor(l.href);
                    }}
                    className="font-display text-lg font-bold transition-colors hover:text-gold"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[0.3em] text-cream/50">Onde</h4>
            <address className="not-italic leading-relaxed text-cream/80">
              {visita.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-3 text-sm text-cream/60">
              {visita.hours.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[0.3em] text-cream/50">Peça & siga</h4>
            <ul className="space-y-2">
              <li>
                <a href={links.cardapio} target="_blank" rel="noopener noreferrer" className="font-display text-lg font-bold transition-colors hover:text-gold">
                  Cardápio online ↗
                </a>
              </li>
              <li>
                <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="font-display text-lg font-bold transition-colors hover:text-gold">
                  Instagram ↗
                </a>
              </li>
              <li>
                <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="font-display text-lg font-bold transition-colors hover:text-gold">
                  WhatsApp ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* wordmark gigante */}
        <div className="overflow-hidden text-center" aria-hidden>
          <span
            ref={giantRef}
            className="inline-block font-script leading-[1.05] text-gold"
            style={{ fontSize: "clamp(6rem, 30vw, 26rem)" }}
          >
            {footer.giant}
          </span>
        </div>

        <div className="mx-auto mt-6 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-cream/10 pt-6 text-xs text-cream/50 md:flex-row">
          <span>{footer.credits}</span>
          <span className="italic">{footer.tagline}</span>
        </div>
      </footer>
    </div>
  );
}
