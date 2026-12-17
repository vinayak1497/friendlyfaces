"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * One route-aware GSAP runtime for declarative [data-anim] blocks rendered by
 * server components. All animation is transform/opacity/clip-path only, and is
 * skipped entirely when the visitor prefers reduced motion.
 */
export default function MotionController() {
  const pathname = usePathname();

  useEffect(() => {
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      html.classList.remove("ff-motion");
      return;
    }
    html.classList.add("ff-motion");
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    gsap.defaults({ ease: "power3.out", duration: 0.9 });

    let cancelled = false;
    let ctx: gsap.Context | null = null;
    let raf = 0;

    const build = () => {
      if (cancelled) return;

      ctx = gsap.context(() => {
        /* ---------------- Declarative blocks ---------------- */
        // The hero entrance is owned by HeroSection so it can coordinate with
        // the intro handoff and its slideshow.
        const blocks = gsap.utils.toArray<HTMLElement>("[data-anim]");
        blocks.forEach((el) => {
          const type = el.dataset.anim;
          if (type === "hero") return;
          const delay = Number(el.dataset.delay || 0);
          const once = true;

          switch (type) {
            case "fade": {
              gsap.fromTo(
                el,
                { y: 28, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.9, delay, scrollTrigger: { trigger: el, start: "top 88%", once } },
              );
              break;
            }
            case "lines": {
              const targets = el.querySelectorAll<HTMLElement>(".line > span");
              if (!targets.length) break;
              gsap.to(targets, {
                y: 0,
                yPercent: 0,
                duration: 1.05,
                stagger: 0.075,
                ease: "power4.out",
                delay,
                scrollTrigger: { trigger: el, start: "top 86%", once },
              });
              break;
            }
            case "stagger": {
              const items = el.querySelectorAll<HTMLElement>("[data-stagger-item]");
              if (!items.length) break;
              gsap.fromTo(
                items,
                { y: 34, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.85,
                  stagger: 0.075,
                  delay,
                  scrollTrigger: { trigger: el, start: "top 86%", once },
                },
              );
              break;
            }
            case "clip": {
              const radius = el.dataset.radius || "24px";
              const img = el.querySelector<HTMLElement>("img");
              const trigger = { trigger: el, start: "top 88%", once };
              gsap.fromTo(
                el,
                { clipPath: `inset(10% 6% 10% 6% round ${radius})` },
                { clipPath: `inset(0% 0% 0% 0% round ${radius})`, duration: 1.15, ease: "power3.inOut", delay, scrollTrigger: trigger },
              );
              if (img) {
                gsap.fromTo(img, { scale: 1.09 }, { scale: 1, duration: 1.35, ease: "power3.out", delay, scrollTrigger: trigger });
              }
              break;
            }
            case "words": {
              const words = el.querySelectorAll<HTMLElement>(".w");
              if (!words.length) break;
              gsap.to(words, {
                opacity: 1,
                ease: "none",
                stagger: 0.08,
                scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 58%", scrub: 0.6 },
              });
              break;
            }
            case "parallax": {
              const speed = Number(el.dataset.speed || 1);
              const scope = el.closest<HTMLElement>("[data-parallax-scope]") || el;
              gsap.fromTo(
                el,
                { yPercent: -4 * speed },
                { yPercent: 4 * speed, ease: "none", scrollTrigger: { trigger: scope, start: "top bottom", end: "bottom top", scrub: true } },
              );
              break;
            }
            case "counter": {
              el.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
                const target = Number(node.dataset.count || 0);
                const prefix = node.dataset.prefix || "";
                const suffix = node.dataset.suffix || "";
                node.textContent = `${prefix}0${suffix}`;
                const proxy = { value: 0 };
                gsap.to(proxy, {
                  value: target,
                  duration: 1.8,
                  ease: "power2.out",
                  scrollTrigger: { trigger: node, start: "top 85%", once: true },
                  onUpdate: () => {
                    node.textContent = `${prefix}${Math.round(proxy.value).toLocaleString("en-IN")}${suffix}`;
                  },
                  onComplete: () => {
                    node.textContent = `${prefix}${target.toLocaleString("en-IN")}${suffix}`;
                  },
                });
              });
              break;
            }
            case "drift": {
              const dist = Number(el.dataset.dist || 60);
              gsap.fromTo(
                el,
                { x: dist },
                { x: -dist, ease: "none", scrollTrigger: { trigger: el.closest("[data-drift-scope]") || el, start: "top bottom", end: "bottom top", scrub: true } },
              );
              break;
            }
            case "card": {
              const dir = el.dataset.dir === "left" ? -1 : 1;
              gsap.fromTo(
                el,
                { x: dir * 56, y: 28, rotate: dir * 1.2, opacity: 0 },
                {
                  x: 0,
                  y: 0,
                  rotate: 0,
                  opacity: 1,
                  duration: 1,
                  ease: "power3.out",
                  delay,
                  scrollTrigger: { trigger: el, start: "top 88%", once },
                },
              );
              break;
            }
            default:
              break;
          }
        });
      });

      html.classList.add("ff-ready");
      requestAnimationFrame(() => ScrollTrigger.refresh());
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        });
      }
    };

    // Allow the new route's DOM and initial styles to settle before measuring.
    raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(build);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
