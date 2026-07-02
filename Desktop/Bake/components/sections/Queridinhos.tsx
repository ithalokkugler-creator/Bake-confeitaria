"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { queridinhos, links } from "@/content/site";
import MagneticButton from "@/components/MagneticButton";
import CrumbsField from "@/components/fx/CrumbsField";

/**
 * Ato 3 — Os Queridinhos: seção pinada; os cards deslizam na horizontal
 * enquanto o marquee diagonal (preenchido/contorno) avança atrás, no estilo
 * "BESTSELLERS" da Bernice. Hover solta farelos.
 */
export default function Queridinhos() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const marqueeRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const track = trackRef.current!;
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      // marquee diagonal avança com o scroll, linhas em direções alternadas
      marqueeRefs.current.forEach((row, i) => {
        if (!row) return;
        gsap.fromTo(
          row,
          { xPercent: i % 2 ? -18 : 0 },
          {
            xPercent: i % 2 ? 0 : -18,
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

  /** explosão de farelos no card */
  const burst = (e: React.MouseEvent<HTMLElement>) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    for (let i = 0; i < 9; i++) {
      const crumb = document.createElement("span");
      const size = gsap.utils.random(4, 9);
      crumb.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${size}px;height:${size}px;border-radius:999px;pointer-events:none;z-index:20;background:${
        ["#3b2a1e", "#b67b3d", "#d9a94e"][i % 3]
      }`;
      card.appendChild(crumb);
      gsap.to(crumb, {
        x: gsap.utils.random(-70, 70),
        y: gsap.utils.random(-90, 30),
        opacity: 0,
        scale: 0.4,
        rotation: gsap.utils.random(-90, 90),
        duration: gsap.utils.random(0.5, 0.9),
        ease: "power2.out",
        onComplete: () => crumb.remove(),
      });
    }
    gsap.fromTo(card, { rotate: 0 }, { rotate: gsap.utils.random(-2.5, 2.5), duration: 0.3, ease: "power2.out" });
  };

  const unburst = (e: React.MouseEvent<HTMLElement>) => {
    gsap.to(e.currentTarget, { rotate: 0, duration: 0.5, ease: "elastic.out(1,0.5)" });
  };

  const marqueeText = queridinhos.marquee.repeat(6);

  return (
    <section
      id="queridinhos"
      ref={sectionRef}
      className="relative h-[320vh] bg-cream"
      aria-label="Os produtos mais pedidos da Bake"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <CrumbsField />

        {/* marquee diagonal */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-[-20%] flex rotate-[-7deg] flex-col justify-center gap-6 opacity-70"
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              ref={(el) => {
                marqueeRefs.current[i] = el;
              }}
              className={`whitespace-nowrap font-display text-7xl font-extrabold leading-none md:text-9xl ${
                i % 2 ? "text-outline" : "text-choco/10"
              }`}
            >
              {marqueeText}
            </div>
          ))}
        </div>

        {/* cabeçalho */}
        <div className="relative z-10 mb-8 px-6 md:px-[8vw]">
          <span className="font-script text-3xl text-caramel md:text-4xl">
            {queridinhos.eyebrow}
          </span>
          <h2 className="font-display text-5xl font-extrabold text-choco md:text-7xl">
            {queridinhos.title}
          </h2>
        </div>

        {/* trilho horizontal */}
        <div ref={trackRef} className="relative z-10 flex w-max items-stretch gap-6 px-6 md:gap-10 md:px-[8vw]">
          {queridinhos.items.map((item) => (
            <article
              key={item.name}
              onMouseEnter={burst}
              onMouseLeave={unburst}
              className="relative w-[76vw] shrink-0 overflow-hidden rounded-b-[28px] rounded-t-[999px] bg-white shadow-[0_18px_60px_rgba(59,42,30,0.14)] sm:w-[340px] md:w-[380px]"
              data-cursor
            >
              <div className="relative aspect-[4/4.4] overflow-hidden bg-ninho">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.img}
                  alt={item.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <span className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full bg-gold px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-choco">
                  {item.tag}
                </span>
              </div>
              <div className="p-6 pb-7">
                <h3 className="font-display text-2xl font-extrabold text-choco">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-choco-mid">{item.desc}</p>
                <a
                  href={links.cardapio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-caramel"
                >
                  quero esse <span aria-hidden>↗</span>
                </a>
              </div>
            </article>
          ))}

          {/* slide final com CTA */}
          <div className="flex w-[76vw] shrink-0 items-center justify-center sm:w-[420px]">
            <MagneticButton>
              <a
                href={links.cardapio}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-full bg-choco px-10 py-6 text-center font-display text-xl font-extrabold text-cream shadow-[0_18px_60px_rgba(59,42,30,0.25)]"
              >
                {queridinhos.cta} ↗
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
