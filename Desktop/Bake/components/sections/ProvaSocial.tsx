"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, Draggable } from "@/lib/gsap";
import { social, visita, links } from "@/content/site";
import MagneticButton from "@/components/MagneticButton";

/**
 * Ato 6 — Prova social + Visita: contadores, depoimentos arrastáveis,
 * grade do Instagram e o bloco "vem provar" com mapa estilizado.
 */
export default function ProvaSocial() {
  const sectionRef = useRef<HTMLElement>(null);
  const dragRef = useRef<HTMLDivElement>(null);
  const dragWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // contadores
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        if (reduced) {
          el.textContent = target.toLocaleString("pt-BR");
          return;
        }
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(obj.v).toLocaleString("pt-BR");
          },
        });
      });

      // depoimentos arrastáveis
      const track = dragRef.current!;
      const wrap = dragWrapRef.current!;
      const bounds = () => ({
        minX: Math.min(0, wrap.clientWidth - track.scrollWidth),
        maxX: 0,
      });
      const drag = Draggable.create(track, {
        type: "x",
        bounds: bounds(),
        inertia: true,
        edgeResistance: 0.75,
        cursor: "grab",
        activeCursor: "grabbing",
      })[0];
      const onResize = () => drag.applyBounds(bounds());
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("resize", onResize);
        drag.kill();
      };
    },
    { scope: sectionRef }
  );

  return (
    <div className="bg-choco">
      {/* cortina curva: do chocolate de volta ao creme */}
      <svg viewBox="0 0 1440 110" className="block w-full bg-choco" preserveAspectRatio="none" aria-hidden>
        <path d="M0,110 C 420,0 1020,0 1440,110 L1440,110 L0,110 Z" className="fill-cream" />
      </svg>

      <section
        ref={sectionRef}
        className="relative overflow-hidden bg-cream px-6 pb-32 pt-8 md:pb-40"
        aria-label="Prova social e como visitar"
      >
        <div className="mx-auto max-w-6xl">
          <span className="font-script text-3xl text-caramel md:text-4xl">{social.eyebrow}</span>
          <h2 className="font-display text-5xl font-extrabold text-choco md:text-7xl">
            {social.title}
          </h2>

          {/* contadores */}
          <dl className="mt-12 grid gap-8 sm:grid-cols-3">
            {social.stats.map((stat) => (
              <div key={stat.label} className="rounded-[32px] border border-choco/10 bg-white p-8 text-center shadow-[0_10px_40px_rgba(59,42,30,0.08)]">
                <dt className="order-2 mt-2 block text-sm text-choco/60">{stat.label}</dt>
                <dd className="font-display text-5xl font-extrabold text-choco md:text-6xl">
                  <span data-count={stat.value}>0</span>
                  <span className="text-gold">{stat.suffix}</span>
                </dd>
              </div>
            ))}
          </dl>

          {/* depoimentos */}
          <div className="mt-20">
            <div className="mb-6 flex items-baseline justify-between">
              <h3 className="font-display text-2xl font-extrabold text-choco md:text-3xl">
                Quem provou, conta
              </h3>
              <span className="text-xs uppercase tracking-[0.3em] text-choco/50">
                {social.dragHint} →
              </span>
            </div>
            <div ref={dragWrapRef} className="overflow-hidden">
              <div ref={dragRef} className="flex w-max gap-6" data-cursor="drag">
                {social.testimonials.map((t, i) => (
                  <blockquote
                    key={i}
                    className="w-[80vw] max-w-sm shrink-0 rounded-[32px] bg-white p-8 shadow-[0_10px_40px_rgba(59,42,30,0.08)]"
                  >
                    <div className="text-gold" aria-label="5 estrelas">
                      ★★★★★
                    </div>
                    <p className="mt-4 text-lg leading-relaxed text-choco">“{t.quote}”</p>
                    <footer className="mt-6 text-sm text-choco/60">
                      {t.name} · <span className="italic">{t.via}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>

          {/* grade do instagram */}
          <div className="mt-20">
            <div className="mb-6 flex items-baseline justify-between">
              <h3 className="font-display text-2xl font-extrabold text-choco md:text-3xl">
                Direto do forno para o feed
              </h3>
              <a
                href={links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-caramel"
              >
                @bake.docecafe ↗
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
              {social.instaGrid.map((tile, i) => (
                <a
                  key={i}
                  href={links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square overflow-hidden rounded-2xl"
                  aria-label={`Ver no Instagram: ${tile.alt}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tile.img}
                    alt={tile.alt}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* visita */}
          <div id="visite" className="mt-24 grid items-center gap-12 md:grid-cols-2">
            {/* mapa estilizado (placeholder) */}
            <div className="relative overflow-hidden rounded-[40px] border border-choco/10 bg-white shadow-[0_18px_60px_rgba(59,42,30,0.1)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/ph/map.svg" alt="Mapa estilizado da região da Bake em Castro/PR" className="w-full" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="map-ping absolute inset-0 rounded-full bg-gold" />
                <span className="relative grid size-6 place-items-center rounded-full bg-gold text-[10px]">
                  🍪
                </span>
              </span>
            </div>

            <div>
              <span className="font-script text-3xl text-caramel md:text-4xl">{visita.eyebrow}</span>
              <h3 className="font-display text-4xl font-extrabold text-choco md:text-5xl">
                {visita.title}
              </h3>
              <address className="mt-6 not-italic leading-relaxed text-choco/80">
                {visita.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <p className="mt-4 leading-relaxed text-choco/60">
                {visita.hours.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {visita.buttons.map((btn) => (
                  <MagneticButton key={btn.label} className="w-full">
                    <a
                      href={links[btn.href]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-full border-2 border-choco px-6 py-4 text-center font-display font-bold text-choco transition-colors hover:bg-choco hover:text-cream"
                    >
                      {btn.label} ↗
                    </a>
                  </MagneticButton>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
