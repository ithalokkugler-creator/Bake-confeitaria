"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { FRAME_COUNT, getFrame, loadFrames, onFramesProgress } from "@/lib/frames";
import { hero, links } from "@/content/site";
import RotatingBadge from "@/components/RotatingBadge";

/**
 * Ato 1 — "O Cookie que se Abre".
 * Seção pinada de 420vh: os 192 frames são "esfregados" pelo scroll num canvas
 * de fundo branco. O título se parte junto com o cookie; palavras-sensação
 * passam em paralaxe; o selo de pedido sobe quando as metades saem de cena.
 */
export default function HeroCookie() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const [poster, setPoster] = useState(false);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        setPoster(true);
        return;
      }

      const canvas = canvasRef.current!;
      const ctx = canvas.getContext("2d")!;
      const frame = { i: 0 };

      const draw = () => {
        const img = getFrame(frame.i);
        const cw = canvas.width;
        const ch = canvas.height;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, cw, ch);
        if (!img) return;
        const ir = img.naturalWidth / img.naturalHeight;
        const cr = cw / ch;
        const dw = cr > ir ? cw : ch * ir;
        const dh = cr > ir ? cw / ir : ch;
        ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(window.innerWidth * dpr);
        canvas.height = Math.round(window.innerHeight * dpr);
        draw();
      };
      window.addEventListener("resize", resize);
      resize();

      loadFrames();
      // redesenha conforme os frames chegam (garante o frame 0 cedo)
      const unsub = onFramesProgress(() => draw());

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });

      // o filme inteiro, mapeado no scroll
      tl.to(frame, { i: FRAME_COUNT - 1, duration: 1, onUpdate: draw }, 0);

      // dica de scroll some logo no começo
      tl.to(hintRef.current, { autoAlpha: 0, duration: 0.04 }, 0.03);

      // o título se parte junto com o cookie (metades para lados opostos)
      tl.to(leftRef.current, { xPercent: -60, rotate: -5, ease: "power1.in", duration: 0.33 }, 0.06);
      tl.to(rightRef.current, { xPercent: 60, rotate: 5, ease: "power1.in", duration: 0.33 }, 0.06);
      tl.to(titleWrapRef.current, { autoAlpha: 0, duration: 0.06 }, 0.36);

      // palavras-sensação em paralaxe enquanto o recheio estica
      const words = gsap.utils.toArray<HTMLElement>(wordsRef.current!.children);
      words.forEach((el, idx) => {
        const at = 0.4 + idx * 0.13;
        tl.fromTo(
          el,
          { autoAlpha: 0, y: 60, rotate: idx % 2 ? 6 : -6 },
          { autoAlpha: 1, y: 0, rotate: idx % 2 ? 3 : -3, duration: 0.07, ease: "power2.out" },
          at
        ).to(el, { autoAlpha: 0, y: -60, duration: 0.07, ease: "power2.in" }, at + 0.13);
      });

      // selo de pedido sobe quando a tela vai clareando
      tl.fromTo(
        badgeRef.current,
        { autoAlpha: 0, scale: 0.5, y: 40 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.1, ease: "back.out(1.6)" },
        0.8
      );

      return () => {
        window.removeEventListener("resize", resize);
        unsub();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="A Bake — a primeira loja de cookies de Castro"
      className={`relative bg-white ${poster ? "h-auto" : "h-[420vh]"}`}
    >
      <div className={`${poster ? "relative" : "sticky"} top-0 h-screen overflow-hidden`}>
        {poster ? (
          // fallback para quem prefere menos movimento
          <img
            src="/cookie/poster-open.webp"
            alt="Cookie da Bake partido ao meio, com recheio cremoso"
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <canvas ref={canvasRef} className="absolute inset-0 size-full" aria-hidden />
        )}

        {/* título que se parte */}
        <div ref={titleWrapRef} className="absolute inset-0 grid place-items-center">
          <div className="relative px-4 text-center">
            {/* luz difusa por trás do texto (melhora leitura sem brilho nas letras) */}
            <div aria-hidden className="hero-scrim" />

            <p className="relative z-10 mb-2">
              <span className="font-script text-4xl text-gold md:text-6xl">{hero.eyebrow}</span>
              <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.4em] text-choco md:text-sm">
                {hero.eyebrowSub}
              </span>
            </p>

            <div className="relative z-10">
              {/* cópia invisível segura o layout */}
              <h1 className="invisible font-display text-[12vw] font-extrabold leading-[0.95] md:text-[8vw]">
                {hero.titleLine1}
                <br />
                {hero.titleLine2}
              </h1>
              {/* metade esquerda */}
              <div
                ref={leftRef}
                aria-hidden
                className="hero-title absolute inset-0 font-display text-[12vw] font-extrabold leading-[0.95] text-choco md:text-[8vw]"
                style={{ clipPath: "inset(0 50% 0 0)" }}
              >
                {hero.titleLine1}
                <br />
                {hero.titleLine2}
              </div>
              {/* metade direita */}
              <div
                ref={rightRef}
                aria-hidden
                className="hero-title absolute inset-0 font-display text-[12vw] font-extrabold leading-[0.95] text-choco md:text-[8vw]"
                style={{ clipPath: "inset(0 0 0 50%)" }}
              >
                {hero.titleLine1}
                <br />
                {hero.titleLine2}
              </div>
            </div>
          </div>
        </div>

        {/* palavras-sensação */}
        <div ref={wordsRef} aria-hidden className="pointer-events-none absolute inset-0">
          <span className="absolute left-[8%] top-[26%] rounded-full border border-choco/15 bg-white/75 px-6 py-3 font-display text-xl font-bold text-choco shadow-[0_10px_30px_rgba(59,42,30,0.12)] backdrop-blur-sm md:text-3xl">
            {hero.sensations[0]}
          </span>
          <span className="absolute right-[7%] top-[48%] rounded-full border border-choco/15 bg-white/75 px-6 py-3 font-display text-xl font-bold text-choco shadow-[0_10px_30px_rgba(59,42,30,0.12)] backdrop-blur-sm md:text-3xl">
            {hero.sensations[1]}
          </span>
          <span className="absolute bottom-[22%] left-[14%] rounded-full border border-choco/15 bg-white/75 px-6 py-3 font-display text-xl font-bold text-gold shadow-[0_10px_30px_rgba(59,42,30,0.12)] backdrop-blur-sm md:text-3xl">
            {hero.sensations[2]}
          </span>
        </div>

        {/* selo de pedido */}
        <div
          ref={badgeRef}
          className={`absolute bottom-[12%] left-1/2 -translate-x-1/2 md:bottom-[14%] md:left-auto md:right-[10%] md:translate-x-0 ${
            poster ? "" : "opacity-0"
          }`}
        >
          <RotatingBadge text={hero.badge} href={links.cardapio} size={140} />
        </div>

        {/* dica de rolagem */}
        <div
          ref={hintRef}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-choco/70"
        >
          <span className="text-xs uppercase tracking-[0.3em]">{hero.hint}</span>
          <svg width="18" height="24" viewBox="0 0 18 24" fill="none" className="scroll-hint-arrow">
            <path d="M9 2v18m0 0 6-6m-6 6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
