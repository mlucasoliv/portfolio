"use client";

import { useEffect, type RefObject } from "react";

declare global {
  interface Window {
    __reveal?: boolean;
  }
}

// Marca cada [data-sec] dentro de `root` com a classe .on quando ele entra
// na tela; o CSS em globals.css faz o resto. Só age se o script do <head>
// tiver ligado .anim no <html> (sem movimento reduzido, com IntersectionObserver).
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    window.__reveal = true;
    const el = root.current;
    if (!el || !document.documentElement.classList.contains("anim")) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("on");
          io.unobserve(entry.target);
        }
      },
      // Pelo topo da seção (e não por % da altura dela): no celular as seções
      // são altas e um limiar em % deixava um vazio na tela por muito tempo.
      { threshold: 0, rootMargin: "0px 0px -12% 0px" }
    );
    el.querySelectorAll("[data-sec]").forEach((sec) => io.observe(sec));
    return () => io.disconnect();
  }, [root]);
}
