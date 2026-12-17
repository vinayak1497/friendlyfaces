"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LogoMark } from "@/components/ui/Logo";
import { getLenis } from "@/lib/lenis";

function jumpToHash(hash: string, smooth: boolean) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const id = hash && hash.length > 1 ? decodeURIComponent(hash.slice(1)) : "";
  const el = id ? document.getElementById(id) : null;
  const lenis = getLenis();
  if (!el) {
    const top = 0;
    if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
    else window.scrollTo({ top, behavior: smooth && !reduced ? "smooth" : "auto" });
    return;
  }
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 104);
  if (lenis && smooth && !reduced) {
    lenis.scrollTo(top, { duration: 1.15 });
  } else if (lenis) {
    lenis.scrollTo(top, { immediate: true, force: true });
  } else {
    window.scrollTo({ top, behavior: smooth && !reduced ? "smooth" : "auto" });
  }
}

/**
 * Fragment links must move keyboard focus (and the sequential focus starting
 * point) to the target, as native hash navigation does. Without this, activating
 * the skip link would leave focus in the header for the next Tab press.
 */
function focusHashTarget(hash: string) {
  const id = hash && hash.length > 1 ? decodeURIComponent(hash.slice(1)) : "";
  const el = id ? document.getElementById(id) : null;
  if (!el) return;
  if (!el.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) {
    el.setAttribute("tabindex", "-1");
  }
  try {
    el.focus({ preventScroll: true });
  } catch {
    /* focus is best-effort */
  }
}

/**
 * Curtain-style page transitions for internal links, plus smooth same-page
 * anchor scrolling and scroll restoration on route change. Completely bypassed
 * for reduced-motion visitors (native navigation, instant anchor jumps).
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [active, setActive] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const inkRef = useRef<HTMLDivElement>(null);
  const greenRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(false);
  const busyRef = useRef(false);
  const prevPathRef = useRef(pathname);
  const revealTlRef = useRef<gsap.core.Timeline | null>(null);
  const safetyRef = useRef<number | null>(null);

  const clearSafety = useCallback(() => {
    if (safetyRef.current) {
      window.clearTimeout(safetyRef.current);
      safetyRef.current = null;
    }
  }, []);

  const unlock = useCallback(() => {
    document.body.classList.remove("ff-locked");
    getLenis()?.start();
  }, []);

  const finishReveal = useCallback(() => {
    const ink = inkRef.current;
    const green = greenRef.current;
    if (ink && green) gsap.set([ink, green], { yPercent: 101 });
    activeRef.current = false;
    busyRef.current = false;
    setActive(false);
    clearSafety();
    unlock();
  }, [clearSafety, unlock]);

  /* Intercept internal link clicks */
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download") || anchor.dataset.noTransition !== undefined) return;
      const raw = anchor.getAttribute("href") || "";
      if (!raw || raw.startsWith("mailto:") || raw.startsWith("tel:")) return;
      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      const samePage = url.pathname === window.location.pathname && url.search === window.location.search;
      if (samePage) {
        if (url.hash) {
          event.preventDefault();
          if (url.hash !== window.location.hash) {
            window.history.pushState(null, "", url.hash);
          }
          jumpToHash(url.hash, true);
          focusHashTarget(url.hash);
        }
        return;
      }

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      event.preventDefault();
      if (activeRef.current || busyRef.current) return;
      busyRef.current = true;

      const ink = inkRef.current;
      const green = greenRef.current;
      const inner = innerRef.current;
      if (!ink || !green || !inner) {
        busyRef.current = false;
        router.push(url.pathname + url.search + url.hash);
        return;
      }

      activeRef.current = true;
      setActive(true);
      document.body.classList.add("ff-locked");
      getLenis()?.stop();
      gsap.killTweensOf([ink, green, inner]);
      gsap.set([ink, green], { yPercent: 101 });
      gsap.set(inner, { opacity: 0, y: 22 });

      const dest = url.pathname + url.search + url.hash;
      const tl = gsap.timeline({
        onComplete: () => {
          try {
            router.push(dest);
          } catch {
            finishReveal();
          }
        },
      });
      tl.to(green, { yPercent: 0, duration: 0.5, ease: "power4.inOut" }, 0)
        .to(ink, { yPercent: 0, duration: 0.5, ease: "power4.inOut" }, 0.06)
        .to(inner, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, 0.3);

      clearSafety();
      safetyRef.current = window.setTimeout(() => {
        // Navigation did not complete in time — never trap the visitor.
        if (activeRef.current) finishReveal();
      }, 4500);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [router, clearSafety, finishReveal]);

  /* Reveal the new page when the route changes */
  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    const hash = window.location.hash;
    // Let the new DOM commit and measure, then position the page under the curtain.
    const raf = requestAnimationFrame(() => {
      jumpToHash(hash, false);
      ScrollTrigger.refresh();

      if (!activeRef.current) {
        busyRef.current = false;
        return;
      }
      const ink = inkRef.current;
      const green = greenRef.current;
      if (!ink || !green) {
        finishReveal();
        return;
      }
      revealTlRef.current?.kill();
      const tl = gsap.timeline({ delay: 0.08, onComplete: finishReveal });
      revealTlRef.current = tl;
      tl.to(ink, { yPercent: -101, duration: 0.64, ease: "power4.inOut" }, 0)
        .to(green, { yPercent: -101, duration: 0.64, ease: "power4.inOut" }, 0.06);
    });

    return () => cancelAnimationFrame(raf);
  }, [pathname, finishReveal]);

  useEffect(() => {
    return () => {
      revealTlRef.current?.kill();
      clearSafety();
      unlock();
      document.body.classList.remove("ff-locked");
    };
  }, [clearSafety, unlock]);

  return (
    <div ref={overlayRef} className="page-transition" data-active={active ? "true" : "false"} aria-hidden="true">
      <div ref={greenRef} className="page-transition__panel page-transition__panel--green" />
      <div ref={inkRef} className="page-transition__panel page-transition__panel--ink">
        <div ref={innerRef} className="page-transition__inner">
          <LogoMark className="page-transition__mark" decorative />
          <span>Every face deserves a reason to smile.</span>
        </div>
      </div>
    </div>
  );
}
