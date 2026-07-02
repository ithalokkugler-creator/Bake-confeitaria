import type Lenis from "lenis";

let instance: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  instance = l;
}

export function getLenis() {
  return instance;
}

/** Scroll suave até uma âncora, com fallback nativo. */
export function scrollToAnchor(hash: string, offset = -90) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(hash, { offset });
    return;
  }
  document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
}
