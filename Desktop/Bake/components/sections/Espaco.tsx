"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { espaco } from "@/content/site";

/**
 * Ato 5 — O Espaço: a parede da loja em versão digital.
 * Fundo chocolate, neon "Bake" acendendo com flicker, fotos em paralaxe,
 * vapor de café e os horários em destaque.
 */
export default function Espaco() {
  const sectionRef = useRef<HTMLElement>(null);
  const neonRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const neon = neonRef.current!;

      if (reduced) {
        neon.classList.remove("neon-dim");
        neon.classList.add("neon");
        return;
      }

      // o neon acende com flicker quando entra na tela
      const flicker = gsap.timeline({
        scrollTrigger: { trigger: neon, start: "top 75%", once: true },
      });
      const on = () => {
        neon.classList.remove("neon-dim");
        neon.classList.add("neon");
      };
      const off = () => {
        neon.classList.add("neon-dim");
        neon.classList.remove("neon");
      };
      flicker
        .call(on)
        .call(off, [], "+=0.08")
        .call(on, [], "+=0.12")
        .call(off, [], "+=0.05")
        .call(on, [], "+=0.18")
        .call(off, [], "+=0.04")
        .call(on, [], "+=0.3")
        .to(neon, { scale: 1.02, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1 }, "+=0.2");

      // fotos em paralaxe
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 40 + i * 30 },
          {
            y: -(40 + i * 30),
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <div className="bg-white">
      {/* cortina curva: do branco para o chocolate */}
      <svg viewBox="0 0 1440 110" className="block w-full bg-white" preserveAspectRatio="none" aria-hidden>
        <path d="M0,110 C 420,0 1020,0 1440,110 L1440,110 L0,110 Z" className="fill-choco" />
      </svg>

      <section
        id="espaco"
        ref={sectionRef}
        data-theme="dark"
        className="relative overflow-hidden bg-choco px-6 pb-32 pt-10 text-cream md:pb-44"
        aria-label="O espaço da Bake"
      >
        {/* neon da parede */}
        <div className="text-center">
          <span
            ref={neonRef}
            className="neon-dim inline-block font-script text-[26vw] leading-[1.1] md:text-[15vw]"
          >
            {espaco.neon}
          </span>
        </div>

        <div className="mx-auto mt-6 grid max-w-6xl gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <h2 className="font-display text-4xl font-extrabold md:text-6xl">{espaco.title}</h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/80">{espaco.text}</p>

            <ul className="mt-8 flex flex-wrap gap-3" aria-label="Comodidades">
              {espaco.chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-cream/20 px-4 py-2 text-sm text-cream/90"
                >
                  {chip}
                </li>
              ))}
            </ul>

            {/* xícara com vapor */}
            <div className="mt-12 flex items-end gap-4">
              <svg width="72" height="72" viewBox="0 0 100 100" fill="none" aria-hidden>
                <g className="steam" stroke="#F5C842" strokeWidth="3" strokeLinecap="round">
                  <path d="M38 34c0-6 5-6 5-12" />
                  <path d="M50 34c0-6 5-6 5-12" />
                  <path d="M62 34c0-6 5-6 5-12" />
                </g>
                <path
                  d="M24 44h48v16a18 18 0 0 1-18 18H42a18 18 0 0 1-18-18V44Z"
                  stroke="#FAF5EE"
                  strokeWidth="3"
                />
                <path d="M72 48h6a9 9 0 0 1 0 18h-7" stroke="#FAF5EE" strokeWidth="3" />
              </svg>
              <div className="rounded-full border-2 border-gold px-6 py-3 font-display text-sm font-bold tracking-wide text-gold md:text-base">
                {espaco.hours}
              </div>
            </div>
          </div>

          {/* fotos do ambiente (placeholders) */}
          <div className="relative flex items-center justify-center gap-4 md:gap-6">
            {espaco.photos.map((photo, i) => (
              <figure
                key={photo.img}
                data-parallax
                className={`w-1/3 overflow-hidden rounded-[100px_100px_24px_24px] border border-cream/10 shadow-[0_24px_80px_rgba(0,0,0,0.4)] ${
                  i === 1 ? "mt-16" : ""
                } ${i === 2 ? "-mt-10" : ""}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.img} alt={photo.alt} loading="lazy" className="aspect-[3/4.4] w-full object-cover" />
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
