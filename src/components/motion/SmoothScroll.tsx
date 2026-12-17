"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import { setLenis } from "@/lib/lenis";

/**
 * Lenis is the single smooth-scroll engine. It is disabled completely when the
 * visitor prefers reduced motion, and cleaned up on hot reload / unmount.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;
    let gsapTicker: { remove: (fn: (time: number) => void) => void } | null = null;

    async function boot() {
      if (disposed || reduced.matches) return;
      try {
        const [lenisMod, gsapMod, stMod] = await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        if (disposed || reduced.matches) return;
        const LenisCtor = lenisMod.default;
        const gsap = gsapMod.gsap ?? gsapMod.default;
        const ScrollTrigger = stMod.ScrollTrigger ?? stMod.default;
        gsap.registerPlugin(ScrollTrigger);

        lenis = new LenisCtor({
          lerp: 0.105,
          smoothWheel: true,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.4,
          syncTouch: false,
          autoRaf: false,
        });
        setLenis(lenis);
        if (
          document.documentElement.classList.contains("intro-playing") ||
          document.body.classList.contains("ff-locked")
        ) {
          lenis.stop();
        }
        lenis.on("scroll", ScrollTrigger.update);
        gsapTicker = gsap.ticker;
        tickerFn = (time: number) => {
          lenis?.raf(time * 1000);
        };
        gsap.ticker.add(tickerFn);
        gsap.ticker.lagSmoothing(0);
      } catch (error) {
        // If smooth scroll cannot load, native scrolling still works.
        console.warn("Friendly Faces: smooth scroll unavailable.", error);
      }
    }

    boot();

    return () => {
      disposed = true;
      if (tickerFn && gsapTicker) gsapTicker.remove(tickerFn);
      setLenis(null);
      lenis?.destroy();
    };
  }, []);

  return null;
}
