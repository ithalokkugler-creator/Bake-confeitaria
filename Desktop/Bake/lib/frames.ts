/**
 * Armazém compartilhado dos 192 frames da sequência "cookie-movie".
 * O Preloader dispara o carregamento; o HeroCookie consome os mesmos objetos.
 */

export const FRAME_COUNT = 192;

export function framePath(i: number, mobile: boolean) {
  return `/cookie/${mobile ? "mobile" : "desktop"}/frame-${String(i).padStart(3, "0")}.webp`;
}

type Listener = (loaded: number) => void;

const store = {
  images: new Array<HTMLImageElement | null>(FRAME_COUNT).fill(null),
  loaded: 0,
  promise: null as Promise<void> | null,
  listeners: new Set<Listener>(),
};

export function onFramesProgress(cb: Listener) {
  store.listeners.add(cb);
  cb(store.loaded);
  return () => {
    store.listeners.delete(cb);
  };
}

export function framesLoaded() {
  return store.loaded;
}

/** Frame mais próximo já carregado (procura para trás, depois para frente). */
export function getFrame(i: number): HTMLImageElement | null {
  const idx = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(i)));
  for (let j = idx; j >= 0; j--) {
    const img = store.images[j];
    if (img?.complete && img.naturalWidth > 0) return img;
  }
  for (let j = idx + 1; j < FRAME_COUNT; j++) {
    const img = store.images[j];
    if (img?.complete && img.naturalWidth > 0) return img;
  }
  return null;
}

export function loadFrames(): Promise<void> {
  if (store.promise) return store.promise;
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;

  store.promise = new Promise<void>((resolve) => {
    let done = 0;
    const bump = () => {
      done++;
      store.loaded = done;
      store.listeners.forEach((l) => l(done));
      if (done === FRAME_COUNT) resolve();
    };
    // O frame 0 é requisitado primeiro (poster/LCP do hero).
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = "async";
      img.onload = bump;
      img.onerror = bump;
      img.src = framePath(i, mobile);
      store.images[i] = img;
    }
  });
  return store.promise;
}
