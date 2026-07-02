"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToAnchor } from "@/lib/lenis";
import { nav, links } from "@/content/site";

/** Nav em pílula: encolhe ao rolar e adapta a cor sobre as seções escuras. */
export default function Navbar() {
  const ref = useRef<HTMLElement>(null);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const darkCount = useRef(0);

  useEffect(() => {
    const el = ref.current!;
    gsap.set(el, { autoAlpha: 0, y: -16 });
    const show = () => gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" });
    window.addEventListener("bake:ready", show, { once: true });

    const triggers: ScrollTrigger[] = [];
    // adapta a cor sobre seções escuras
    document.querySelectorAll<HTMLElement>('[data-theme="dark"]').forEach((section) => {
      triggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: "top 72px",
          end: "bottom 72px",
          onToggle: (self) => {
            darkCount.current += self.isActive ? 1 : -1;
            setDark(darkCount.current > 0);
          },
        })
      );
    });
    triggers.push(
      ScrollTrigger.create({
        start: 120,
        end: "max",
        onToggle: (self) => setScrolled(self.isActive),
      })
    );

    return () => {
      window.removeEventListener("bake:ready", show);
      triggers.forEach((t) => t.kill());
    };
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToAnchor(href);
  };

  return (
    <>
      <header
        ref={ref}
        className={`fixed left-1/2 top-4 z-[70] flex -translate-x-1/2 items-center gap-5 rounded-full border backdrop-blur-md transition-[padding,background-color,border-color] duration-500 ${
          dark
            ? "border-cream/15 bg-choco/70 text-cream"
            : "border-choco/10 bg-cream/80 text-choco"
        } ${scrolled ? "px-5 py-2" : "px-6 py-3"}`}
      >
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            scrollToAnchor("body" as string, 0);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-script text-2xl leading-none text-gold"
          aria-label="Bake — voltar ao topo"
        >
          Bake
        </a>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Navegação principal">
          {nav.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => go(e, l.href)}
              className="text-sm font-medium opacity-80 transition-opacity hover:opacity-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={links.cardapio}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden rounded-full px-4 py-2 text-sm font-semibold transition-colors md:block ${
            dark ? "bg-gold text-choco" : "bg-choco text-cream"
          }`}
        >
          {nav.cta} ↗
        </a>

        <button
          className="grid size-9 place-items-center rounded-full md:hidden"
          onClick={() => setOpen(true)}
          aria-label="Abrir menu"
        >
          <span className="relative block h-[2px] w-5 bg-current before:absolute before:-top-[6px] before:block before:h-[2px] before:w-5 before:bg-current after:absolute after:top-[6px] after:block after:h-[2px] after:w-5 after:bg-current" />
        </button>
      </header>

      {/* menu mobile */}
      {open && (
        <div className="fixed inset-0 z-[80] flex flex-col bg-choco px-8 py-6 text-cream">
          <div className="flex items-center justify-between">
            <span className="font-script text-3xl text-gold">Bake</span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="grid size-10 place-items-center rounded-full border border-cream/20 text-xl"
            >
              ×
            </button>
          </div>
          <nav className="mt-16 flex flex-col gap-8" aria-label="Menu">
            {nav.links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className="font-display text-4xl font-extrabold"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href={links.cardapio}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto rounded-full bg-gold py-4 text-center font-semibold text-choco"
          >
            {nav.cta} ↗
          </a>
        </div>
      )}
    </>
  );
}
