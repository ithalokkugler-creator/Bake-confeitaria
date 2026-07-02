"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { loadFrames, onFramesProgress, FRAME_COUNT } from "@/lib/frames";
import { loader } from "@/content/site";

const MIN_TIME = 1800; // tempo mínimo em tela (ms)
const READY_RATIO = 0.35; // libera com 35% dos frames (resto segue em background)

/** "Pré-aquecendo o forno": carrega os frames com % real e sai com a cortina curva. */
export default function Preloader() {
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [phrase, setPhrase] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let exited = false;

    // a experiência sempre começa do frame 0 (cookie inteiro)
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    // trava o scroll enquanto o forno esquenta
    document.body.style.overflow = "hidden";
    getLenis()?.stop();

    const phraseTimer = window.setInterval(
      () => setPhrase((p) => (p + 1) % loader.phrases.length),
      900
    );

    const exit = () => {
      if (exited) return;
      exited = true;
      window.clearInterval(phraseTimer);

      const tl = gsap.timeline({
        onComplete: () => {
          setGone(true);
          document.body.style.overflow = "";
          getLenis()?.start();
          ScrollTrigger.refresh();
          window.dispatchEvent(new CustomEvent("bake:ready"));
        },
      });
      tl.to(contentRef.current, { autoAlpha: 0, y: -24, duration: 0.4, ease: "power2.in" })
        .to(
          panelRef.current,
          {
            yPercent: -100,
            borderBottomLeftRadius: "50% 16vh",
            borderBottomRightRadius: "50% 16vh",
            duration: 1.1,
            ease: "power4.inOut",
          },
          "-=0.05"
        );
    };

    const maybeExit = (loaded: number) => {
      const elapsed = performance.now() - start;
      if (loaded >= FRAME_COUNT * READY_RATIO && elapsed >= MIN_TIME) exit();
      else if (loaded >= FRAME_COUNT * READY_RATIO) {
        window.setTimeout(() => exit(), MIN_TIME - elapsed);
      }
    };

    const unsub = onFramesProgress((loaded) => {
      setProgress(Math.min(100, Math.round((loaded / FRAME_COUNT) * 100)));
      maybeExit(loaded);
    });
    loadFrames();

    return () => {
      window.clearInterval(phraseTimer);
      unsub();
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (gone) return null;

  return (
    <div
      ref={panelRef}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-choco"
      aria-label="Carregando o site da Bake"
    >
      <div ref={contentRef} className="flex flex-col items-center gap-6 text-center">
        <span className="font-script text-7xl text-gold md:text-8xl">Bake</span>
        <span className="text-xs uppercase tracking-[0.35em] text-cream/60">
          doces e cafés · Castro/PR
        </span>
        <div className="mt-4 flex flex-col items-center gap-2">
          <span className="font-display text-5xl font-extrabold tabular-nums text-cream">
            {progress}%
          </span>
          <span className="text-sm italic text-gold" aria-live="polite">
            {loader.phrases[phrase]}
          </span>
        </div>
      </div>
    </div>
  );
}
