"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { cardapio, links } from "@/content/site";

/**
 * Ato 4 — Cardápio: título em arco + lista de categorias com a clássica
 * imagem que segue o cursor (image-trail). Tudo aponta para o Goomer.
 */
export default function Cardapio() {
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLImageElement>(null);
  const quick = useRef<{ x?: ReturnType<typeof gsap.quickTo>; y?: ReturnType<typeof gsap.quickTo> }>({});

  useGSAP(
    () => {
      const fine = window.matchMedia("(pointer: fine)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!fine || reduced) return;

      const preview = previewRef.current!;
      quick.current.x = gsap.quickTo(preview, "x", { duration: 0.5, ease: "power3.out" });
      quick.current.y = gsap.quickTo(preview, "y", { duration: 0.5, ease: "power3.out" });

      const move = (e: MouseEvent) => {
        const r = sectionRef.current!.getBoundingClientRect();
        quick.current.x?.(e.clientX - r.left);
        quick.current.y?.(e.clientY - r.top);
      };
      sectionRef.current!.addEventListener("mousemove", move);
      return () => sectionRef.current?.removeEventListener("mousemove", move);
    },
    { scope: sectionRef }
  );

  const showPreview = (img: string) => {
    const el = previewRef.current;
    if (!el || !quick.current.x) return;
    el.src = img;
    gsap.to(el, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "power2.out" });
  };
  const hidePreview = () => {
    const el = previewRef.current;
    if (!el) return;
    gsap.to(el, { autoAlpha: 0, scale: 0.85, duration: 0.3, ease: "power2.in" });
  };

  return (
    <section
      id="cardapio"
      ref={sectionRef}
      className="relative overflow-hidden bg-white px-6 py-32 md:py-44"
      aria-label="Categorias do cardápio"
    >
      {/* título em arco */}
      <div className="pointer-events-none mx-auto max-w-4xl">
        <svg viewBox="0 0 700 260" className="w-full" aria-hidden>
          <defs>
            <path id="bake-arc" d="M 40 240 A 420 420 0 0 1 660 240" fill="none" />
          </defs>
          <text className="fill-choco font-display" style={{ fontSize: 38, fontWeight: 800, letterSpacing: 3 }}>
            <textPath href="#bake-arc" startOffset="50%" textAnchor="middle">
              {cardapio.arcTitle}
            </textPath>
          </text>
        </svg>
        <div className="-mt-24 flex justify-center md:-mt-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/fotos/cookie-chocolate.webp"
            alt="Cookie de chocolate recheado da Bake"
            className="size-32 rounded-full border-4 border-ninho object-cover shadow-[0_14px_40px_rgba(59,42,30,0.2)] md:size-44"
          />
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-5xl md:mt-24">
        <div className="mb-6 flex items-baseline justify-between">
          <span className="font-script text-3xl text-gold md:text-4xl">{cardapio.eyebrow}</span>
          <span className="hidden text-xs uppercase tracking-[0.3em] text-choco/50 md:block">
            {cardapio.note}
          </span>
        </div>

        <ul className="divide-y divide-choco/10 border-y border-choco/10">
          {cardapio.categories.map((cat) => (
            <li key={cat.name}>
              <a
                href={links.cardapio}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => showPreview(cat.img)}
                onMouseLeave={hidePreview}
                className="group flex items-center justify-between gap-4 py-7 transition-colors md:py-9"
              >
                <span className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
                  <span className="font-display text-3xl font-extrabold text-choco transition-transform duration-300 group-hover:translate-x-3 group-hover:text-caramel md:text-5xl">
                    {cat.name}
                  </span>
                  <span className="text-sm italic text-choco/50">{cat.note}</span>
                </span>
                <span
                  aria-hidden
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-choco/15 text-lg text-choco transition-all duration-300 group-hover:border-gold group-hover:bg-gold"
                >
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center">
          <a
            href={links.cardapio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border-2 border-choco px-8 py-4 font-display font-bold text-choco transition-colors hover:bg-choco hover:text-cream"
          >
            {cardapio.cta} ↗
          </a>
        </p>
      </div>

      {/* imagem que segue o cursor */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={previewRef}
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 hidden h-72 w-56 -translate-x-1/2 -translate-y-1/2 rotate-3 rounded-[110px] object-cover opacity-0 shadow-[0_24px_70px_rgba(59,42,30,0.3)] md:block"
      />
    </section>
  );
}
