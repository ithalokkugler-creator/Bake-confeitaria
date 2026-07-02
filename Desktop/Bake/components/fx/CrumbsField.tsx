"use client";

import { useEffect, useRef } from "react";
import { getLenis } from "@/lib/lenis";

/**
 * Farelos flutuantes em three.js (aprimoramento progressivo).
 * Pontos nas cores da marca derivam lentamente e reagem à velocidade do
 * scroll. Se o dispositivo for modesto, simplesmente não renderiza.
 */
export default function CrumbsField() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mem = (navigator as { deviceMemory?: number }).deviceMemory;
    if (!fine || reduced || window.innerWidth < 768 || (mem !== undefined && mem < 4)) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      try {
        const THREE = await import("three");
        if (cancelled || !hostRef.current) return;

        const host = hostRef.current;
        const w = host.clientWidth;
        const h = host.clientHeight;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setSize(w, h);
        renderer.domElement.style.cssText = "position:absolute;inset:0;pointer-events:none;";
        host.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
        camera.position.z = 12;

        const COUNT = 110;
        const positions = new Float32Array(COUNT * 3);
        const colors = new Float32Array(COUNT * 3);
        const speeds = new Float32Array(COUNT);
        const palette = [new THREE.Color("#3b2a1e"), new THREE.Color("#b67b3d"), new THREE.Color("#d9a94e")];
        for (let i = 0; i < COUNT; i++) {
          positions[i * 3] = (Math.random() - 0.5) * 24;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
          const c = palette[i % 3];
          colors[i * 3] = c.r;
          colors[i * 3 + 1] = c.g;
          colors[i * 3 + 2] = c.b;
          speeds[i] = 0.15 + Math.random() * 0.5;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

        // textura circular (farelo redondo)
        const cv = document.createElement("canvas");
        cv.width = cv.height = 32;
        const cx = cv.getContext("2d")!;
        cx.fillStyle = "#fff";
        cx.beginPath();
        cx.arc(16, 16, 14, 0, Math.PI * 2);
        cx.fill();
        const tex = new THREE.CanvasTexture(cv);

        const mat = new THREE.PointsMaterial({
          size: 0.14,
          map: tex,
          vertexColors: true,
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
        });
        const points = new THREE.Points(geo, mat);
        scene.add(points);

        let raf = 0;
        const tick = () => {
          const vel = getLenis()?.velocity ?? 0;
          const pos = geo.getAttribute("position") as { array: Float32Array; needsUpdate: boolean };
          const arr = pos.array;
          for (let i = 0; i < COUNT; i++) {
            arr[i * 3 + 1] -= (speeds[i] * 0.008 + vel * 0.0022 * speeds[i]);
            if (arr[i * 3 + 1] < -8) arr[i * 3 + 1] = 8;
            if (arr[i * 3 + 1] > 8) arr[i * 3 + 1] = -8;
          }
          pos.needsUpdate = true;
          points.rotation.y += 0.0006;
          renderer.render(scene, camera);
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        const onResize = () => {
          const nw = host.clientWidth;
          const nh = host.clientHeight;
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        };
        window.addEventListener("resize", onResize);

        cleanup = () => {
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", onResize);
          geo.dispose();
          mat.dispose();
          tex.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        // WebGL indisponível: segue sem farelos
      }
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return <div ref={hostRef} aria-hidden className="absolute inset-0 overflow-hidden" />;
}
