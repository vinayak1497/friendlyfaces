"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import {
  GREEN_PATHS,
  LIME_CIRCLE,
  LIME_PATH,
  ORANGE_CIRCLE,
  ORANGE_PATH,
  WORDMARK_PATHS,
} from "@/data/logoPaths";
import { getLenis } from "@/lib/lenis";

/**
 * First-visit 6s logo build. The exact Friendly Faces geometry is assembled
 * piece by piece as flat 2D vector shapes on a plain off-white field (no
 * gradients, no particles). Armed by the inline head script
 * (html.intro-playing) only on the homepage, once per browser session, never
 * under reduced motion. The overlay lifts away while the hero plays in.
 */
export default function LogoIntro() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const skipHandlerRef = useRef<(() => void) | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const handedOffRef = useRef(false);
  const finishedRef = useRef(false);
  const releaseTimerRef = useRef<number | null>(null);

  /* Arm the overlay on first homepage paint if the head script flagged it */
  useEffect(() => {
    if (pathname !== "/") return;
    const html = document.documentElement;
    if (!html.classList.contains("intro-playing")) return;
    if (active) return;
    try {
      sessionStorage.setItem("ff-intro-seen", "1");
    } catch {
      /* storage may be blocked — intro still plays */
    }
    document.body.classList.add("ff-locked");
    getLenis()?.stop();
    // The overlay is armed by the inline head script before hydration, so it can
    // only be switched on after reading that external DOM state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActive(true);
  }, [pathname, active]);

  /* Build and play the timeline once the overlay is in the DOM */
  useEffect(() => {
    if (!active) return;
    const root = rootRef.current;
    if (!root) return;

    const html = document.documentElement;
    let cancelled = false;
    // A pending StrictMode cleanup is cancelled by the immediately re-run setup.
    if (releaseTimerRef.current !== null) {
      window.clearTimeout(releaseTimerRef.current);
      releaseTimerRef.current = null;
    }
    finishedRef.current = false;
    handedOffRef.current = false;

    const handoff = () => {
      if (handedOffRef.current) return;
      handedOffRef.current = true;
      html.classList.remove("intro-playing");
      window.dispatchEvent(new Event("ff:intro:handoff"));
    };

    const release = () => {
      document.body.classList.remove("ff-locked");
      getLenis()?.start();
    };

    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      handoff();
      tlRef.current = null;
      root.classList.remove("is-active");
      root.style.display = "none";
      release();
      skipHandlerRef.current = null;
      setActive(false);
    };

    skipHandlerRef.current = () => {
      tlRef.current?.kill();
      finish();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        skipHandlerRef.current?.();
      } else if (event.key === "Tab") {
        // Only one focusable control exists while the intro plays.
        event.preventDefault();
        skipRef.current?.focus({ preventScroll: true });
      }
    };

    skipRef.current?.focus({ preventScroll: true });
    window.addEventListener("keydown", onKeyDown);

    (async () => {
      try {
        const mod = await import("gsap");
        const gsap = mod.gsap ?? mod.default;
        if (cancelled || !rootRef.current) return;
        const rootEl = rootRef.current;

        const leaves = Array.from(rootEl.querySelectorAll<SVGPathElement>(".intro__leaf"));
        const figures = Array.from(rootEl.querySelectorAll<SVGPathElement>(".intro__figure"));
        const circles = Array.from(rootEl.querySelectorAll<SVGCircleElement>(".intro__circle"));
        const letters = Array.from(rootEl.querySelectorAll<SVGGElement>(".intro__letter"));
        const tag = rootEl.querySelector<HTMLElement>(".intro__tag");
        const bar = rootEl.querySelector<HTMLElement>(".intro__progress-bar");
        const skip = rootEl.querySelector<HTMLElement>(".intro__skip");

        if (
          !tag ||
          !bar ||
          leaves.length < 3 ||
          figures.length < 2 ||
          circles.length < 2 ||
          letters.length === 0
        ) {
          finish();
          return;
        }

        gsap.set(rootEl, { display: "flex", yPercent: 0, opacity: 1 });
        rootEl.classList.add("is-active");

        /* Initial states: flat vector shapes start from nothing. */
        const leafAngles = [-24, 20, 14];
        leaves.forEach((leaf, i) => {
          gsap.set(leaf, {
            opacity: 1,
            scale: 0,
            rotate: leafAngles[i] ?? 12,
            transformOrigin: "50% 78%",
          });
        });

        gsap.set(circles[0], { opacity: 1, scale: 0, transformOrigin: "50% 50%" });
        gsap.set(circles[1], { opacity: 1, scale: 0, y: -16, transformOrigin: "50% 50%" });

        figures.forEach((figure) => {
          const length = figure.getTotalLength();
          gsap.set(figure, {
            opacity: 1,
            fillOpacity: 0,
            stroke: figure.dataset.color || "#1f221d",
            strokeWidth: 3.4,
            strokeLinejoin: "round",
            strokeLinecap: "round",
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        });

        gsap.set(letters, { opacity: 0, y: 18, scale: 0.72, transformOrigin: "50% 50%" });
        gsap.set(tag, { opacity: 0, y: 14 });
        gsap.set(bar, { scaleX: 0, transformOrigin: "0% 50%" });

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: finish,
        });
        tlRef.current = tl;

        const HANDOFF_AT = 5.2;

        tl
          /* 0.1–0.9 — heads and leaves sprout from nothing */
          .to(circles[0], { scale: 1, duration: 0.55, ease: "back.out(2)" }, 0.12)
          .to(circles[1], { scale: 1, y: 0, duration: 0.6, ease: "back.out(1.9)" }, 0.32)
          .to(leaves[0], { scale: 1, rotate: 0, duration: 0.6, ease: "back.out(1.5)" }, 0.44)
          .to(leaves[1], { scale: 1, rotate: 0, duration: 0.65, ease: "back.out(1.5)" }, 0.6)
          .to(leaves[2], { scale: 1, rotate: 0, duration: 0.7, ease: "back.out(1.5)" }, 0.78)
          /* 1.05–3.1 — two figures draw themselves as outlines, then fill in flat colour */
          .to(figures[0], { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, 1.05)
          .to(figures[0], { fillOpacity: 1, duration: 0.36, ease: "power2.out" }, 1.95)
          .to(figures[0], { strokeOpacity: 0, duration: 0.3, ease: "power1.out" }, 2.1)
          .to(figures[1], { strokeDashoffset: 0, duration: 1.25, ease: "power2.inOut" }, 1.8)
          .to(figures[1], { fillOpacity: 1, duration: 0.36, ease: "power2.out" }, 2.75)
          .to(figures[1], { strokeOpacity: 0, duration: 0.3, ease: "power1.out" }, 2.9)
          /* 3.0–4.25 — the wordmark letters step around the arc */
          .to(
            letters,
            { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.055, ease: "back.out(2)" },
            3.0,
          )
          /* progress hairline tracks the build */
          .to(bar, { scaleX: 1, duration: 5.15, ease: "none" }, 0)
          /* 4.22–4.8 — tagline settles under the complete mark */
          .to(tag, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 4.22)
          /* 5.2–6.08 — hand off to the hero, then lift the paper field away */
          .call(handoff, undefined, HANDOFF_AT)
          .to([tag, skip], { opacity: 0, duration: 0.28, ease: "power2.in" }, HANDOFF_AT)
          .to(rootEl, { yPercent: -100, duration: 0.88, ease: "power4.inOut" }, HANDOFF_AT);
      } catch (error) {
        console.warn("Friendly Faces: logo intro unavailable, showing page.", error);
        finish();
      }
    })();

    return () => {
      cancelled = true;
      window.removeEventListener("keydown", onKeyDown);
      tlRef.current?.kill();
      tlRef.current = null;
      skipHandlerRef.current = null;
      if (!finishedRef.current) {
        // Unmount mid-intro: release on the next tick unless this was only a
        // StrictMode effect re-run (the re-run setup clears this timer).
        finishedRef.current = true;
        releaseTimerRef.current = window.setTimeout(() => {
          releaseTimerRef.current = null;
          html.classList.remove("intro-playing");
          release();
        }, 0);
      }
    };
  }, [active]);

  return (
    <div
      ref={rootRef}
      className={`intro${active ? " is-active" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Friendly Faces logo animation"
      data-lenis-prevent
    >
      <button
        ref={skipRef}
        type="button"
        className="intro__skip"
        onClick={() => skipHandlerRef.current?.()}
      >
        Skip intro
        <ArrowUpRight aria-hidden="true" />
      </button>

      <div className="intro__center">
        <div className="intro__art" aria-hidden="true">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 500 500"
            shapeRendering="geometricPrecision"
            focusable="false"
          >
            <g fill="#5ed72d">
              {GREEN_PATHS.map((d, i) => (
                <path key={d.slice(0, 24)} className={`intro__leaf intro__leaf--${i}`} d={d} />
              ))}
            </g>
            <g fill="#f6642d">
              <circle
                className="intro__circle intro__circle--orange"
                cx={ORANGE_CIRCLE[0]}
                cy={ORANGE_CIRCLE[1]}
                r={ORANGE_CIRCLE[2]}
              />
              <path className="intro__figure intro__figure--orange" data-color="#f6642d" d={ORANGE_PATH} />
            </g>
            <g fill="#e0fe33">
              <circle
                className="intro__circle intro__circle--lime"
                cx={LIME_CIRCLE[0]}
                cy={LIME_CIRCLE[1]}
                r={LIME_CIRCLE[2]}
              />
              <path className="intro__figure intro__figure--lime" data-color="#5ed72d" d={LIME_PATH} />
            </g>
            <g fill="#e6d95d" className="intro__wordmark">
              {WORDMARK_PATHS.map((p) => (
                <g key={p.transform} className="intro__letter">
                  <path transform={p.transform} d={p.d} />
                </g>
              ))}
            </g>
          </svg>
        </div>
        <p className="intro__tag">Every face deserves a reason to smile.</p>
      </div>

      <div className="intro__progress" aria-hidden="true">
        <span className="intro__progress-bar" />
      </div>
    </div>
  );
}
