"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import { ALL_EVIDENCE } from "@/data/achievements";
import { getLenis } from "@/lib/lenis";

const VERIFIED = ALL_EVIDENCE.filter((item) => item.kind === "verified");
const MOMENTS = ALL_EVIDENCE.filter((item) => item.kind === "moment");

function indexOfSlug(slug: string) {
  return ALL_EVIDENCE.findIndex((item) => item.slug === slug);
}

export default function AchievementsGallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  const openedFromHash = useRef(false);
  const active = openIndex !== null ? ALL_EVIDENCE[openIndex] : null;

  const openAt = useCallback((index: number) => {
    if (typeof document !== "undefined") {
      lastTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    openedFromHash.current = false;
    setOpenIndex(index);
  }, []);

  const close = useCallback(() => {
    setOpenIndex(null);
    if (openedFromHash.current || (typeof window !== "undefined" && window.location.hash)) {
      openedFromHash.current = false;
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, []);

  const step = useCallback((dir: 1 | -1) => {
    setOpenIndex((current) => {
      if (current === null) return current;
      return (current + dir + ALL_EVIDENCE.length) % ALL_EVIDENCE.length;
    });
  }, []);

  /* Open directly when arriving from a card link such as /achievements#thane-vaibhav-2022 */
  useEffect(() => {
    const syncFromHash = () => {
      const slug = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (!slug) return;
      const idx = indexOfSlug(slug);
      if (idx !== -1) {
        openedFromHash.current = true;
        setOpenIndex(idx);
        document.body.classList.add("ff-locked");
        getLenis()?.stop();
      }
    };
    const timer = window.setTimeout(syncFromHash, 120);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  /* Scroll lock, focus trap, keyboard controls, focus restore */
  useEffect(() => {
    if (openIndex === null) return;
    const lenis = getLenis();
    const body = document.body;
    const hadClass = body.classList.contains("ff-locked");
    body.classList.add("ff-locked");
    lenis?.stop();
    const focusTimer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 50);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
        return;
      }
      if (event.key === "Tab") {
        const panel = dialogRef.current;
        if (!panel) return;
        const focusables = Array.from(panel.querySelectorAll<HTMLElement>("button:not([disabled]), a[href]")).filter(
          (el) => el.offsetParent !== null,
        );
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
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      if (!hadClass) body.classList.remove("ff-locked");
      lenis?.start();
    };
  }, [openIndex, close, step]);

  /* Restore focus after closing */
  const wasOpen = useRef(false);
  useEffect(() => {
    if (openIndex !== null) {
      wasOpen.current = true;
      return;
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      lastTrigger.current?.focus({ preventScroll: true });
    }
  }, [openIndex]);

  return (
    <>
      {/* Verified recognition */}
      <section id="verified" className="ach-section" aria-labelledby="verified-title">
        <div className="shell">
          <div className="ach-section__head">
            <div className="section-index">
              <b>01</b>
              <span>Verified recognition</span>
            </div>
            <h2 id="verified-title" className="ach-section__title">
              Seven documents, <em className="serif serif--deep">kept on the record.</em>
            </h2>
            <p className="ach-section__intro">
              Each item below is shown because the artefact itself carries a legible date, issuer and citation. Select
              any document to read it fullscreen — and check the claims against the document.
            </p>
          </div>

          <div className="ach-grid">
            {VERIFIED.map((item, i) => (
              <article key={item.slug} id={item.slug} className="ach-card" data-kind={item.kind}>
                <button
                  type="button"
                  className="ach-card__media"
                  onClick={() => openAt(indexOfSlug(item.slug))}
                  aria-label={`Open “${item.title}” in the fullscreen evidence viewer`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 900px) 92vw, 56vw"
                    className="ach-card__img"
                    style={{ objectFit: "contain" }}
                  />
                  <span className="ach-card__index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="ach-card__expand" aria-hidden="true">
                    <Expand />
                    <span>View fullscreen</span>
                  </span>
                </button>
                <div className="ach-card__body">
                  <div className="ach-card__meta">
                    <span className="tag">{item.type}</span>
                    <span>{item.dateLabel}</span>
                  </div>
                  <h3 className="ach-card__title">{item.title}</h3>
                  <p className="ach-card__issuer">{item.issuer}</p>
                  <p className="ach-card__summary">{item.summary}</p>
                  <button type="button" className="arrow-link ach-card__open" onClick={() => openAt(indexOfSlug(item.slug))}>
                    Open evidence
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Moments */}
      <section id="moments" className="ach-moments" aria-labelledby="moments-title">
        <div className="shell">
          <div className="ach-moments__head">
            <div>
              <div className="section-index">
                <b>02</b>
                <span>Moments of gratitude</span>
              </div>
              <h2 id="moments-title" className="ach-section__title">
                Kept as moments. <em className="serif serif--orange">Not claims.</em>
              </h2>
            </div>
            <p className="ach-moments__intro">
              Two real photographs of bouquets and felicitations. Neither carries a legible citation or date of its own,
              so we keep them here — as moments of thanks, without claiming any organisation&rsquo;s official endorsement.
            </p>
          </div>

          <div className="ach-moments__grid">
            {MOMENTS.map((item) => (
              <article key={item.slug} id={item.slug} className="moment-card">
                <button
                  type="button"
                  className="moment-card__media"
                  onClick={() => openAt(indexOfSlug(item.slug))}
                  aria-label={`Open “${item.title}” in the fullscreen viewer`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 800px) 92vw, 46vw"
                    className="ach-card__img"
                    style={{ objectFit: "contain" }}
                  />
                  <span className="ach-card__expand" aria-hidden="true">
                    <Expand />
                    <span>View fullscreen</span>
                  </span>
                </button>
                <div className="moment-card__body">
                  <div className="ach-card__meta">
                    <span className="tag">{item.dateLabel}</span>
                    <span>{item.issuer}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <button type="button" className="arrow-link" onClick={() => openAt(indexOfSlug(item.slug))}>
                    Open photo
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {active && openIndex !== null
        ? createPortal(
            <div
              ref={dialogRef}
              className="viewer"
              role="dialog"
              aria-modal="true"
              aria-label={`Recognition evidence viewer — ${active.title}`}
              data-lenis-prevent
            >
              <div className="viewer__top">
                <span className="viewer__count" aria-live="polite">
                  {String(openIndex + 1).padStart(2, "0")} <i>/</i> {String(ALL_EVIDENCE.length).padStart(2, "0")}
                  <span className="viewer__count-kind">{active.kind === "verified" ? "Verified record" : "Moment of gratitude"}</span>
                </span>
                <div className="viewer__top-actions">
                  <a href={active.image} target="_blank" rel="noopener noreferrer" className="viewer__openfile">
                    Open file
                    <ArrowUpRight aria-hidden="true" />
                    <span className="sr-only">(opens the image in a new tab)</span>
                  </a>
                  <button ref={closeRef} type="button" className="viewer__close" onClick={close}>
                    Close
                    <X aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="viewer__body">
                <div className="viewer__stage">
                  <button type="button" className="viewer__nav viewer__nav--prev" onClick={() => step(-1)} aria-label="Previous item">
                    <ArrowLeft aria-hidden="true" />
                  </button>
                  <figure className="viewer__figure" key={active.image}>
                    <Image
                      src={active.image}
                      alt={active.alt}
                      width={active.w}
                      height={active.h}
                      sizes="(max-width: 900px) 96vw, 72vw"
                      className="viewer__img"
                      priority
                    />
                  </figure>
                  <button type="button" className="viewer__nav viewer__nav--next" onClick={() => step(1)} aria-label="Next item">
                    <ArrowRight aria-hidden="true" />
                  </button>
                </div>

                <aside className="viewer__info" aria-label="About this record">
                  <p className="viewer__type">
                    {active.type} · {active.dateLabel}
                  </p>
                  <h2 className="viewer__title">{active.title}</h2>
                  <p className="viewer__issuer">{active.issuer}</p>
                  <p className="viewer__summary">{active.summary}</p>
                  <div className="viewer__facts">
                    <p className="viewer__facts-label">What the record shows</p>
                    <ul>
                      {active.facts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                  {active.kind === "moment" ? (
                    <p className="viewer__note">
                      A moment of gratitude only — no official endorsement is claimed or implied.
                    </p>
                  ) : null}
                </aside>
              </div>

              <div className="viewer__thumbs" role="group" aria-label="All evidence items">
                {ALL_EVIDENCE.map((item, i) => (
                  <button
                    key={item.slug}
                    type="button"
                    className="viewer__thumb"
                    aria-label={`View item ${i + 1}: ${item.title}`}
                    aria-current={i === openIndex ? "true" : undefined}
                    onClick={() => setOpenIndex(i)}
                  >
                    <Image src={item.image} alt="" width={item.w} height={item.h} sizes="78px" />
                  </button>
                ))}
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
