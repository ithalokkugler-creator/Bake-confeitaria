"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, SplitText } from "@/lib/gsap";
import { manifesto, hero, links } from "@/content/site";
import RotatingBadge from "@/components/RotatingBadge";

/** Ato 2 — Manifesto: leitura guiada pelo scroll, palavras-chave em dourado. */
export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const split = new SplitText(textRef.current, { type: "words" });
      // destaca as palavras-chave
      split.words.forEach((w) => {
        const clean = (w.textContent || "").toLowerCase().replace(/[^a-zà-ú]/g, "");
        if (manifesto.keywords.some((k) => clean.startsWith(k))) {
          w.classList.add("text-gold");
        }
      });

      if (reduced) return;

      gsap.fromTo(
        split.words,
        { opacity: 0.12, y: "0.35em" },
        {
          opacity: 1,
          y: 0,
          stagger: 0.03,
          ease: "none",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 78%",
            end: "bottom 45%",
            scrub: 0.4,
          },
        }
      );

      // doodles em paralaxe
      gsap.utils.toArray<HTMLElement>("[data-doodle]").forEach((el, i) => {
        gsap.to(el, {
          yPercent: i % 2 ? -30 : 30,
          rotate: i % 2 ? 12 : -12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-white to-cream px-6 py-36 md:py-52"
      aria-label="Manifesto da Bake"
    >
      {/* doodle: cookie */}
      <svg
        data-doodle
        aria-hidden
        className="absolute left-[6%] top-[14%] hidden w-20 text-gold/70 md:block md:w-28"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <circle cx="50" cy="50" r="38" strokeDasharray="4 6" />
        <circle cx="38" cy="42" r="4" fill="currentColor" stroke="none" />
        <circle cx="60" cy="36" r="4" fill="currentColor" stroke="none" />
        <circle cx="56" cy="60" r="4" fill="currentColor" stroke="none" />
        <circle cx="40" cy="64" r="3" fill="currentColor" stroke="none" />
      </svg>
      {/* doodle: xícara */}
      <svg
        data-doodle
        aria-hidden
        className="absolute bottom-[16%] right-[7%] w-20 text-caramel/70 md:w-28"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <path d="M25 45h44v18a16 16 0 0 1-16 16H41a16 16 0 0 1-16-16V45Z" />
        <path d="M69 48h6a8 8 0 0 1 0 16h-6" />
        <path d="M38 36c0-5 4-5 4-10M50 36c0-5 4-5 4-10" strokeLinecap="round" />
      </svg>

      <div className="mx-auto max-w-5xl">
        <span className="font-script text-3xl text-gold md:text-4xl">{manifesto.eyebrow}</span>
        <p
          ref={textRef}
          className="mt-6 font-display text-4xl font-extrabold leading-[1.12] text-choco md:text-6xl"
        >
          {manifesto.text}
        </p>
      </div>

      <div className="mx-auto mt-16 flex max-w-5xl justify-end">
        <RotatingBadge text={hero.badge} href={links.cardapio} size={120} />
      </div>
    </section>
  );
}
