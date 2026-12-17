"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import type { GalleryImage } from "@/data/events";
import { getLenis } from "@/lib/lenis";

type Props = {
  images: GalleryImage[];
  /** Index of the cover already shown on the page; thumbnails below start after it. */
  skipFirst?: boolean;
  label?: string;
};

export default function GalleryLightbox({ images, skipFirst = true, label = "Event gallery" }: Props) {
  const visible = skipFirst ? images.slice(1) : images;
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTrigger = useRef<number | null>(null);

  const close = useCallback(() => {
    setOpenIndex(null);
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setOpenIndex((current) => {
        if (current === null) return current;
        return (current + dir + images.length) % images.length;
      });
    },
    [images.length],
  );

  /* Scroll lock, keyboard controls, focus trap and focus restoration */
  useEffect(() => {
    if (openIndex === null) return;
    const lenis = getLenis();
    const body = document.body;
    const hadClass = body.classList.contains("ff-locked");
    body.classList.add("ff-locked");
    lenis?.stop();
    const focusTimer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 40);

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
        const focusables = Array.from(
          panel.querySelectorAll<HTMLElement>('button:not([disabled])'),
        ).filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (event.shiftKey) {
          if (active === first || !panel.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !panel.contains(active)) {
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

  /* Restore focus to the thumbnail that opened the viewer */
  useEffect(() => {
    if (openIndex === null && lastTrigger.current !== null) {
      triggerRefs.current[lastTrigger.current]?.focus({ preventScroll: true });
      lastTrigger.current = null;
    }
  }, [openIndex]);

  const openAt = (index: number, triggerIndex: number) => {
    lastTrigger.current = triggerIndex;
    setOpenIndex(index);
  };

  if (!visible.length) return null;
  const active = openIndex !== null ? images[openIndex] : null;

  return (
    <>
      <div className={`event-gallery event-gallery--count-${visible.length}`}>
        {visible.map((img, i) => {
          const fullIndex = skipFirst ? i + 1 : i;
          return (
            <button
              key={img.src}
              ref={(el) => {
                triggerRefs.current[i] = el;
              }}
              type="button"
              className="event-gallery__item"
              onClick={() => openAt(fullIndex, i)}
              aria-label={`Open photo ${fullIndex + 1} of ${images.length} in fullscreen viewer: ${img.alt}`}
              data-no-transition
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.w}
                height={img.h}
                sizes="(max-width: 800px) 92vw, 46vw"
                className="event-gallery__img"
              />
              <span className="event-gallery__expand" aria-hidden="true">
                <Expand />
              </span>
            </button>
          );
        })}
      </div>

      {active && openIndex !== null
        ? createPortal(
            <div
              className="lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={`${label} — fullscreen viewer`}
              data-lenis-prevent
              ref={dialogRef}
              onMouseDown={(e) => {
                if (e.target === e.currentTarget) close();
              }}
            >
              <div className="lightbox__top">
                <span className="lightbox__count" aria-live="polite">
                  {String(openIndex + 1).padStart(2, "0")} <i>/</i> {String(images.length).padStart(2, "0")}
                </span>
                <button ref={closeRef} type="button" className="lightbox__close" onClick={close}>
                  Close
                  <X aria-hidden="true" />
                </button>
              </div>

              <div className="lightbox__stage" onMouseDown={(e) => e.target === e.currentTarget && close()}>
                <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => step(-1)} aria-label="Previous photo">
                  <ArrowLeft aria-hidden="true" />
                </button>
                <figure className="lightbox__figure" key={active.src}>
                  <Image
                    src={active.src}
                    alt={active.alt}
                    width={active.w}
                    height={active.h}
                    sizes="92vw"
                    className="lightbox__img"
                    priority
                  />
                  <figcaption className="lightbox__caption">
                    <span>{active.alt}</span>
                    <span className="lightbox__hint">Use ← → keys to browse · Esc to close</span>
                  </figcaption>
                </figure>
                <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => step(1)} aria-label="Next photo">
                  <ArrowRight aria-hidden="true" />
                </button>
              </div>

              <div className="lightbox__thumbs" role="group" aria-label="Choose a photo">
                {images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    className="lightbox__thumb"
                    aria-label={`View photo ${i + 1}: ${img.alt}`}
                    aria-current={i === openIndex ? "true" : undefined}
                    onClick={() => setOpenIndex(i)}
                  >
                    <Image src={img.src} alt="" width={img.w} height={img.h} sizes="84px" />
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
