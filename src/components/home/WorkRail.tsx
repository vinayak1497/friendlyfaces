"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { FriendlyEvent } from "@/data/events";
import { getLenis } from "@/lib/lenis";

export default function WorkRail({ events, total }: { events: FriendlyEvent[]; total: number }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1000px) and (prefers-reduced-motion: no-preference)", () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 32);

      /* The section is made tall enough to scroll through the whole rail; its inner
         panel is position: sticky (see home2.css .work-rail.is-pinned). Sticky keeps
         the DOM exactly as React rendered it so route changes can unmount cleanly. */
      section.classList.add("is-pinned");
      const setHeight = () => {
        section.style.height = `${Math.round(window.innerHeight + getDistance() + 2)}px`;
      };
      setHeight();

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + (getDistance() + 2),
          scrub: 0.8,
          invalidateOnRefresh: true,
          onRefresh: setHeight,
          onUpdate: (self) => {
            if (barRef.current) gsap.set(barRef.current, { scaleX: Math.max(0.04, self.progress) });
          },
        },
      });

      /* Re-measure the section before ScrollTrigger recalculates on resize. */
      const onRefreshInit = () => setHeight();
      ScrollTrigger.addEventListener("refreshInit", onRefreshInit);

      /* Keyboard users tab through the cards in DOM order. If the focused card is
         outside the clipped viewport, move the rail (via window scroll, which drives
         the scrub) so focus is never off-screen. */
      const onFocusIn = (event: FocusEvent) => {
        const target = event.target as HTMLElement | null;
        const card = target?.closest<HTMLElement>(".work-card");
        if (!card) return;
        const distance = getDistance();
        if (distance <= 0) return;
        const rect = card.getBoundingClientRect();
        const margin = 32;
        const currentX = Number(gsap.getProperty(track, "x")) || 0;
        let nextX = currentX;
        if (rect.right > window.innerWidth - margin) nextX = currentX - (rect.right - (window.innerWidth - margin));
        else if (rect.left < margin) nextX = currentX + (margin - rect.left);
        nextX = Math.min(0, Math.max(-distance, nextX));
        if (Math.abs(nextX - currentX) < 1) return;
        const progress = -nextX / distance;
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const targetY = sectionTop + progress * (distance + 2);
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(targetY, { duration: 0.5 });
        else window.scrollTo({ top: targetY });
      };
      track.addEventListener("focusin", onFocusIn);

      return () => {
        track.removeEventListener("focusin", onFocusIn);
        ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: "transform" });
        if (barRef.current) gsap.set(barRef.current, { clearProps: "transform" });
        section.classList.remove("is-pinned");
        section.style.height = "";
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="work-rail theme-ink" aria-labelledby="work-title">
      <div className="work-rail__inner">
        <div className="work-rail__head shell">
          <div>
            <p className="kicker kicker--lime">Explore our work</p>
            <h2 id="work-title" className="work-rail__title">
              Five years, <em className="serif serif--lime">fifteen</em> reasons to show up.
            </h2>
          </div>
          <div className="work-rail__aside">
            <p>
              Health camps, flooded streets, festival stages, forest chains and fort tables — a few chapters from our
              archive, newest first.
            </p>
            <Link href="/events" className="arrow-link work-rail__all">
              View all {total} events
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="work-rail__viewport">
          <div ref={trackRef} className="work-rail__track">
            {events.map((event, i) => (
              <article className="work-card" key={event.slug}>
                <Link href={`/events/${event.slug}`} className="work-card__link" aria-label={`${event.name} — ${event.dateLabel}`}>
                  <div className="work-card__media">
                    <Image
                      src={event.cover.src}
                      alt={event.cover.alt}
                      fill
                      sizes="(max-width: 999px) 82vw, 38vw"
                      className="work-card__img"
                    />
                    <span className="work-card__num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="work-card__go" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </div>
                  <div className="work-card__meta">
                    <span className="tag" data-cat={event.category}>
                      {event.category}
                    </span>
                    <span>{event.dateLabel}</span>
                    {event.location ? <span>{event.location}</span> : null}
                  </div>
                  <h3 className="work-card__title">{event.name}</h3>
                  <p className="work-card__summary">{event.summary}</p>
                </Link>
              </article>
            ))}

            <article className="work-card work-card--outro">
              <div className="work-card__outro-inner">
                <span className="work-card__outro-num">{total}</span>
                <p className="work-card__outro-label">documented initiatives between May 2021 and November 2026.</p>
                <p className="work-card__outro-copy">
                  From four tulsi plants after a storm to eleven fort replicas at Raigad — every entry is dated, photographed
                  and kept on the record.
                </p>
                <Link href="/events" className="btn">
                  Explore the archive
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>

        <div className="work-rail__foot shell">
          <div className="work-rail__progress" aria-hidden="true">
            <div ref={barRef} className="work-rail__progress-bar" />
          </div>
          <span className="work-rail__hint">
            Keep scrolling to move through the archive <ArrowRight aria-hidden="true" />
          </span>
        </div>
      </div>
    </section>
  );
}
