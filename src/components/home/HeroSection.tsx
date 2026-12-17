"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import gsap from "gsap";
import { HERO } from "@/data/content";

const SLIDE_INTERVAL = 5000;
const FADE_DURATION = 1.25;

/** The stacked lock-up reads cleaner without trailing stops on the short lines. */
const stripStop = (line: string) => line.replace(/\.+$/, "");

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const slideARef = useRef<HTMLImageElement>(null);
  const slideBRef = useRef<HTMLImageElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeIndexRef = useRef(0);
  const pausedRef = useRef(false);

  /* ---------------- Entrance timeline (waits for intro handoff if active) ---------------- */
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let cancelled = false;
    let played = false;
    let ctx: gsap.Context | null = null;
    let handoffHandler: (() => void) | null = null;

    const lines = hero.querySelectorAll<HTMLElement>("[data-hero-line]");
    const fades = hero.querySelectorAll<HTMLElement>("[data-hero-fade]");
    const arcs = hero.querySelectorAll<SVGPathElement>(".hero__line-arc");
    const bg = bgRef.current;

    ctx = gsap.context(() => {
      gsap.set(lines, { yPercent: 118, opacity: 0 });
      gsap.set(fades, { opacity: 0, y: 20 });
      if (bg) gsap.set(bg, { scale: 1.08 });
      if (arcs.length) gsap.set(arcs, { opacity: 1, strokeDasharray: 1, strokeDashoffset: 1 });
    }, hero);

    const play = () => {
      if (played || cancelled || !heroRef.current) return;
      played = true;

      ctx?.add(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (bg) {
          tl.to(bg, { scale: 1, duration: 2, ease: "power2.out" }, 0);
        }
        if (arcs.length) {
          tl.to(arcs, { strokeDashoffset: 0, duration: 1.9, stagger: 0.2, ease: "power2.inOut" }, 0.35);
        }
        tl.to(lines, { yPercent: 0, opacity: 1, duration: 1, stagger: 0.09, ease: "power4.out" }, 0.08).to(
          fades,
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.09 },
          0.42,
        );
      });
    };

    if (document.documentElement.classList.contains("intro-playing")) {
      handoffHandler = play;
      window.addEventListener("ff:intro:handoff", handoffHandler, { once: true });
    } else {
      play();
    }

    return () => {
      cancelled = true;
      if (handoffHandler) window.removeEventListener("ff:intro:handoff", handoffHandler);
      ctx?.revert();
    };
  }, []);

  /* ---------------- 5s dual-layer cross-fade background slideshow ---------------- */
  useEffect(() => {
    const slides: readonly (typeof HERO.slides)[number][] = HERO.slides;
    const layerA = slideARef.current;
    const layerB = slideBRef.current;
    if (!layerA || !layerB || slides.length === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(layerA, { opacity: 1, scale: 1, zIndex: 1 });
      gsap.set(layerB, { opacity: 0, scale: 1, zIndex: 0 });
      return;
    }

    let disposed = false;
    let activeLayer: 0 | 1 = 0;
    let advancing = false;
    let timerId: number | null = null;
    let preloadTimer: number | null = null;
    let kenBurns: gsap.core.Tween | null = null;

    gsap.set(layerA, { opacity: 1, scale: 1, zIndex: 1 });
    gsap.set(layerB, { opacity: 0, scale: 1, zIndex: 0 });
    kenBurns = gsap.fromTo(layerA, { scale: 1 }, { scale: 1.06, duration: 7.6, ease: "none" });

    if (slides.length < 2) return;

    const preload = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new window.Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });

    const advance = async () => {
      if (disposed || advancing || pausedRef.current || document.hidden) return;
      const nextIndex = (activeIndexRef.current + 1) % slides.length;
      const nextSlide = slides[nextIndex];
      if (!nextSlide) return;

      advancing = true;
      await preload(nextSlide.src);
      if (disposed) {
        advancing = false;
        return;
      }

      const incoming = activeLayer === 0 ? layerB : layerA;
      const outgoing = activeLayer === 0 ? layerA : layerB;
      activeLayer = activeLayer === 0 ? 1 : 0;
      activeIndexRef.current = nextIndex;

      incoming.src = nextSlide.src;
      incoming.style.objectPosition = nextSlide.position;

      gsap.set(incoming, { opacity: 0, scale: 1.015, zIndex: 2 });
      gsap.set(outgoing, { zIndex: 1 });

      kenBurns?.kill();
      kenBurns = gsap.fromTo(incoming, { scale: 1.015 }, { scale: 1.065, duration: 7.6, ease: "none" });

      gsap.to(incoming, { opacity: 1, duration: FADE_DURATION, ease: "power2.inOut" });
      gsap.to(outgoing, {
        opacity: 0,
        duration: FADE_DURATION,
        ease: "power2.inOut",
        onComplete: () => {
          if (!disposed) gsap.set(outgoing, { zIndex: 0 });
        },
      });

      setActiveIndex(nextIndex);
      advancing = false;
    };

    const startTimer = () => {
      if (timerId !== null) return;
      timerId = window.setInterval(() => {
        void advance();
      }, SLIDE_INTERVAL);
    };

    const stopTimer = () => {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stopTimer();
      else if (!pausedRef.current) startTimer();
    };

    startTimer();
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Warm the cache once the first paint has settled.
    preloadTimer = window.setTimeout(() => {
      slides.slice(1).forEach((slide) => {
        void preload(slide.src);
      });
    }, 1000);

    return () => {
      disposed = true;
      stopTimer();
      if (preloadTimer !== null) window.clearTimeout(preloadTimer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      kenBurns?.kill();
    };
  }, []);

  const togglePaused = () => {
    setPaused((prev) => {
      const next = !prev;
      pausedRef.current = next;
      return next;
    });
  };

  const total = HERO.slides.length;
  const activeSlide = HERO.slides[activeIndex] ?? HERO.slides[0];

  return (
    <section ref={heroRef} className="hero" aria-labelledby="hero-title">
      {/* Full-bleed background slideshow */}
      <div ref={bgRef} className="hero__bg" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={slideARef}
          src={HERO.slides[0].src}
          alt=""
          className="hero__slide"
          style={{ objectPosition: HERO.slides[0].position }}
          fetchPriority="high"
          decoding="async"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={slideBRef}
          src={HERO.slides[1]?.src ?? HERO.slides[0].src}
          alt=""
          className="hero__slide"
          style={{ objectPosition: HERO.slides[1]?.position ?? HERO.slides[0].position }}
          decoding="async"
        />
      </div>
      <div className="hero__shade" aria-hidden="true" />

      {/* Hand-drawn lime arcs across the photograph (wide viewports) */}
      <svg
        className="hero__lines hero__lines--wide"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <path className="hero__line-arc" pathLength={1} d="M 982 14 C 1076 130, 1226 264, 1448 392" />
        <path
          className="hero__line-arc"
          pathLength={1}
          d="M -30 848 C 150 806, 392 826, 640 880 C 756 905, 860 932, 968 972"
        />
      </svg>
      {/* Narrow-screen arcs, drawn for tall portrait viewports */}
      <svg
        className="hero__lines hero__lines--narrow"
        viewBox="0 0 600 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <path className="hero__line-arc" pathLength={1} d="M 436 44 C 472 150, 520 252, 606 376" />
        <path
          className="hero__line-arc"
          pathLength={1}
          d="M -24 758 C 110 714, 286 738, 452 806 C 512 832, 560 862, 620 906"
        />
      </svg>

      <div className="hero__inner">
        <p className="hero__eyebrow" data-hero-fade>
          <span className="hero__eyebrow-dot" aria-hidden="true" />
          <span className="hero__eyebrow-text">
            {HERO.introText}{" "}
            <span className="hero__eyebrow-label">
              {HERO.introLabel}
              <svg
                className="hero__squiggle"
                viewBox="0 0 120 14"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M2 8 C 18 3, 34 10, 54 6.5 C 74 3, 94 9, 118 5.5" />
                <path d="M16 12 C 38 9.5, 68 11.5, 104 10" opacity="0.75" />
              </svg>
            </span>
          </span>
        </p>

        <h1 id="hero-title" className="hero__title">
          <span className="hero__line">
            <span data-hero-line>{stripStop(HERO.line1)}</span>
          </span>
          <span className="hero__line">
            <span data-hero-line>{stripStop(HERO.line2)}</span>
          </span>
          <span className="hero__line hero__line--hl">
            <span className="hero__hl-wrap" data-hero-line>
              <svg
                className="hero__brush"
                viewBox="0 0 640 132"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M 52 18 C 112 10, 174 15, 236 12 C 300 9, 364 14, 426 11 C 480 8, 534 12, 580 9 L 608 10 L 598 19 L 634 25 L 602 32 L 638 41 L 604 48 L 632 56 L 600 63 L 636 72 L 601 79 L 624 88 L 594 95 L 616 105 L 582 110 C 534 120, 480 114, 422 119 C 362 124, 302 116, 242 121 C 184 126, 130 118, 86 122 C 72 123, 60 121, 50 118 L 26 113 L 38 104 L 6 98 L 34 90 L 2 82 L 32 75 L 5 67 L 36 60 L 9 52 L 40 45 L 18 38 L 42 29 Z" />
                <path d="M 4 12 C 24 6, 46 4, 70 5 L 50 13 Z" />
                <path d="M 6 114 C 28 119, 52 122, 78 123 L 54 129 Z" />
                <path d="M 588 2 L 636 6 L 606 12 Z" />
                <path d="M 590 114 L 636 112 L 610 124 Z" />
              </svg>
              <span className="hero__hl">{stripStop(HERO.line3)}</span>
              <svg
                className="hero__spark"
                viewBox="0 0 120 80"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M 22 58 L 28 34" />
                <path d="M 48 52 L 62 28" />
                <path d="M 74 54 L 92 38" />
                <path d="M 86 72 C 100 70, 110 62, 116 50" />
              </svg>
            </span>
          </span>
          <span className="hero__line">
            <span data-hero-line>{HERO.line4}</span>
          </span>
        </h1>

        <p className="hero__lead" data-hero-fade>
          {HERO.lead}
        </p>

        <div className="hero__actions" data-hero-fade>
          <Link href={HERO.ctaPrimaryHref} className="btn btn--lime hero__btn">
            {HERO.ctaPrimary}
            <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link href={HERO.ctaSecondaryHref} className="btn btn--ghost-light hero__btn">
            {HERO.ctaSecondary}
          </Link>
        </div>
      </div>

      <p className="sr-only">
        Background photo {activeIndex + 1} of {total}: {activeSlide.caption}. {activeSlide.alt}.
      </p>
      <button
        type="button"
        className="hero__pause"
        onClick={togglePaused}
        aria-label={paused ? "Play background photo slideshow" : "Pause background photo slideshow"}
        aria-pressed={paused}
      >
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </section>
  );
}
