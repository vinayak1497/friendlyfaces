"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon } from "@/components/ui/Icons";
import { NAV, ORG } from "@/data/org";
import { getLenis } from "@/lib/lenis";

function isActive(pathname: string, href: string) {
  const base = href.split("#")[0];
  if (base === "/") return pathname === "/";
  if (base === "/about") return pathname === "/about" || pathname.startsWith("/about/");
  if (base === "/events") return pathname === "/events" || pathname.startsWith("/events/");
  return pathname === base;
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  /* Scroll-aware floating nav: hide going down, return going up */
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const diff = y - lastY;
      if (Math.abs(diff) < 6) return;
      if (y < 140) setHidden(false);
      else if (diff > 0) setHidden(true);
      else setHidden(false);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock scroll, trap focus and support Escape while the menu is open */
  useEffect(() => {
    if (!menuOpen) return;
    const lenis = getLenis();
    // Own class (not .ff-locked) so releasing the menu can never unlock an
    // in-flight page transition that shares body.ff-locked.
    if (lenis) lenis.stop();
    document.body.classList.add("ff-menu-open");

    const focusTimer = window.setTimeout(() => {
      firstMenuLinkRef.current?.focus({ preventScroll: true });
    }, 90);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        menuBtnRef.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== "Tab") return;
      const panel = menuRef.current;
      if (!panel) return;
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeEl = document.activeElement;
      if (event.shiftKey) {
        if (activeEl === first || !panel.contains(activeEl)) {
          event.preventDefault();
          last.focus();
        }
      } else if (activeEl === last || !panel.contains(activeEl)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    // Browser back/forward can change the route without a click inside the menu.
    window.addEventListener("popstate", closeMenu);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", closeMenu);
      document.body.classList.remove("ff-menu-open");
      // Don't release the smooth-scroll lock owned by an in-flight page transition.
      if (lenis && !document.body.classList.contains("ff-locked")) lenis.start();
    };
  }, [menuOpen, closeMenu]);

  /* Close menu if the viewport grows to desktop */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1241px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className="site-header" data-hidden={hidden && !menuOpen ? "true" : "false"} data-scrolled={scrolled ? "true" : "false"}>
        <div className="site-header__inner">
          <nav className="nav" aria-label="Primary">
            <Link href="/" className="nav__brand" aria-label="Friendly Faces — home">
              <LogoMark className="nav__mark" decorative />
              <span className="nav__wordmark">
                Friendly Faces
                <small>Thane · Since 2021</small>
              </span>
            </Link>

            <ul className="nav__links">
              {NAV.map((item) => (
                <li key={item.label} className="nav__item">
                  <Link
                    href={item.href}
                    className="nav__link"
                    aria-current={isActive(pathname, item.href) && !item.children ? "page" : undefined}
                    data-active={item.children ? isActive(pathname, item.href) : undefined}
                  >
                    {item.label}
                    {item.children ? <ChevronDown aria-hidden="true" /> : null}
                  </Link>
                  {item.children ? (
                    <div className="nav__dropdown" role="group" aria-label={item.label}>
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href}>
                          <strong>{child.label}</strong>
                          <span>{child.description}</span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>

            <div className="nav__actions">
              <Link href="/get-involved" className="nav__cta">
                Join the Movement
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <button
                ref={menuBtnRef}
                type="button"
                className="nav__menu-btn"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((open) => !open)}
              >
                <Menu aria-hidden="true" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        className="mobile-menu"
        data-open={menuOpen ? "true" : "false"}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-menu__bar">
          <Link href="/" className="nav__brand" onClick={closeMenu} aria-label="Friendly Faces — home">
            <LogoMark className="nav__mark" decorative />
            <span className="nav__wordmark">
              Friendly Faces
              <small>Thane · Since 2021</small>
            </span>
          </Link>
          <button type="button" className="mobile-menu__close" onClick={closeMenu} aria-label="Close menu">
            <X aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-menu__nav" aria-label="Mobile">
          {NAV.map((item, idx) => (
            <div className="mobile-menu__row" key={item.label}>
              <Link
                ref={idx === 0 ? firstMenuLinkRef : undefined}
                href={item.href}
                className="mobile-menu__link"
                onClick={closeMenu}
              >
                {item.label}
                <small>{String(idx + 1).padStart(2, "0")}</small>
              </Link>
              {item.children ? (
                <div className="mobile-menu__sub">
                  {item.children.map((child) => (
                    <Link key={child.href} href={child.href} onClick={closeMenu}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="mobile-menu__foot">
          <Link href="/get-involved" className="btn" onClick={closeMenu} style={{ width: "100%" }}>
            Join the Movement
            <ArrowUpRight aria-hidden="true" />
          </Link>
          <div className="mobile-menu__contact">
            <a href={ORG.phone.href}>{ORG.phone.display}</a>
            <a href={ORG.email.href}>{ORG.email.display}</a>
            <a href={ORG.socials.instagram.href} target="_blank" rel="noopener noreferrer">
              Instagram <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a href={ORG.socials.facebook.href} target="_blank" rel="noopener noreferrer">
              Facebook <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <a href={ORG.socials.instagram.href} target="_blank" rel="noopener noreferrer" aria-label="Friendly Faces on Instagram (opens in a new tab)" style={{ width: 44, height: 44, borderRadius: "50%", border: "1.5px solid rgba(31,34,29,.35)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a href={ORG.socials.facebook.href} target="_blank" rel="noopener noreferrer" aria-label="Friendly Faces on Facebook (opens in a new tab)" style={{ width: 44, height: 44, borderRadius: "50%", border: "1.5px solid rgba(31,34,29,.35)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <FacebookIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
