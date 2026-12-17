"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FOOTPRINTS } from "@/data/content";

export type PlaceEvent = { slug: string; name: string; dateLabel: string };
export type Place = (typeof FOOTPRINTS)[number] & { events: PlaceEvent[] };

export default function FootprintsMap({ places }: { places: Place[] }) {
  const [selected, setSelected] = useState(places[0]?.id ?? "thane");
  const mapRef = useRef<HTMLDivElement>(null);
  const active = places.find((p) => p.id === selected) ?? places[0];

  useEffect(() => {
    const root = mapRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const route = root.querySelector<SVGPathElement>(".map__route");
      let routeTween: gsap.core.Tween | null = null;
      if (route) {
        const length = route.getTotalLength();
        gsap.set(route, { strokeDasharray: length, strokeDashoffset: length });
        routeTween = gsap.to(route, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top 78%", end: "bottom 60%", scrub: 0.8 },
        });
      }
      const pins = root.querySelectorAll<HTMLElement>(".map-pin");
      const pinTween = gsap.from(pins, {
        scale: 0,
        opacity: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: "back.out(1.8)",
        scrollTrigger: { trigger: root, start: "top 72%", once: true },
      });
      return () => {
        routeTween?.scrollTrigger?.kill();
        routeTween?.kill();
        pinTween.scrollTrigger?.kill();
        pinTween.kill();
        // Only undo what GSAP wrote — "all" would also strip React's left/top
        // inline styles that position each pin on the map.
        gsap.set(pins, { clearProps: "opacity,transform,scale" });
      };
    });
    return () => mm.revert();
  }, []);

  if (!active) return null;

  return (
    <section id="footprints" className="footprints" aria-labelledby="footprints-title">
      <div className="shell">
        <div className="footprints__head">
          <div>
            <p className="kicker">Our footprints</p>
            <h2 id="footprints-title" className="display footprints__title" data-anim="lines">
              <span className="line">
                <span>Rooted in Thane.</span>
              </span>
              <span className="line">
                <span>
                  <em className="serif serif--deep">Reaching</em> where we&rsquo;re needed.
                </span>
              </span>
            </h2>
          </div>
          <p className="footprints__intro" data-anim="fade">
            Four places across Maharashtra hold chapters of our work. Tap a pin to see what happened there — from our home
            base in Thane to the Konkan coast and the fort at Raigad.
          </p>
        </div>

        <div className="footprints__grid">
          <div className="footprints__map-wrap" ref={mapRef}>
            <svg
              viewBox="0 0 560 620"
              className="footprints__svg"
              role="img"
              aria-label="Stylised map of western Maharashtra marking Thane, Raigad, Khed and Chiplun"
            >
              <rect width="560" height="620" fill="#f4f7ee" />
              {/* sea */}
              <path
                d="M0 0 H118 C 96 120 154 210 178 306 C 196 380 242 486 300 620 H0 Z"
                fill="#c9edb8"
              />
              {/* land contour decorations */}
              <g fill="none" stroke="#d9e5cd" strokeWidth="1.6">
                <path d="M372 54 C 440 108 404 206 498 268 C 534 292 552 320 560 352" />
                <path d="M418 30 C 486 86 462 186 560 250" />
                <path d="M300 560 C 372 528 426 558 480 530 C 520 510 544 520 560 508" />
                <path d="M250 76 C 296 96 310 136 360 150" />
              </g>
              {/* coastline */}
              <path
                className="map__coast"
                d="M118 0 C 96 120 154 210 178 306 C 196 380 242 486 300 620"
                fill="none"
                stroke="#1f221d"
                strokeOpacity="0.28"
                strokeWidth="1.6"
              />
              {/* sea waves */}
              <g fill="none" stroke="#1f221d" strokeOpacity="0.25" strokeWidth="1.4" strokeLinecap="round">
                <path d="M42 138 q 10 -8 20 0 t 20 0" />
                <path d="M70 170 q 10 -8 20 0 t 20 0" />
                <path d="M52 448 q 10 -8 20 0 t 20 0" />
                <path d="M92 486 q 10 -8 20 0 t 20 0" />
                <path d="M118 548 q 10 -8 20 0 t 20 0" />
              </g>
              <text x="38" y="318" fill="#267a32" fontSize="11" fontWeight="600" letterSpacing="2.4" transform="rotate(-76 38 318)">
                ARABIAN SEA
              </text>
              <text x="540" y="38" textAnchor="end" fill="#5b6257" fontSize="10.5" fontWeight="600" letterSpacing="2">
                WESTERN MAHARASHTRA
              </text>
              {/* compass */}
              <g transform="translate(500 566)" fill="none" stroke="#1f221d" strokeWidth="1.4">
                <circle r="24" strokeOpacity="0.35" />
                <path d="M0 -16 L6 4 L0 0 L-6 4 Z" fill="#1f221d" stroke="none" />
                <text x="0" y="-30" textAnchor="middle" fill="#1f221d" stroke="none" fontSize="10" fontWeight="700">
                  N
                </text>
              </g>
              {/* route */}
              <path
                className="map__route-base"
                d="M172 120 C 196 160 232 190 244 258 C 282 320 320 366 332 430 S 372 470 388 486"
                fill="none"
                stroke="#1f221d"
                strokeOpacity="0.35"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="1 10"
              />
              <path
                className="map__route"
                d="M172 120 C 196 160 232 190 244 258 C 282 320 320 366 332 430 S 372 470 388 486"
                fill="none"
                stroke="#f6642d"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* subtle concentric ripples from home */}
              <g fill="none" stroke="#5ed72d" strokeWidth="1.6" opacity="0.75">
                <circle cx="172" cy="120" r="36" />
                <circle cx="172" cy="120" r="56" opacity="0.6" />
              </g>
              {/* small labels for context */}
              <text x="96" y="596" fill="#267a32" fontSize="12" fontWeight="600" fontStyle="italic">
                Konkan coast
              </text>
            </svg>

            {places.map((place) => (
              <button
                key={place.id}
                type="button"
                className={`map-pin${place.anchor === "end" ? " map-pin--end" : ""}`}
                style={{ left: `${(place.x / 560) * 100}%`, top: `${(place.y / 620) * 100}%` }}
                data-active={selected === place.id ? "true" : "false"}
                aria-pressed={selected === place.id}
                aria-label={`Show Friendly Faces work in ${place.name}`}
                onClick={() => setSelected(place.id)}
              >
                <span className="map-pin__pulse" aria-hidden="true" />
                <span className="map-pin__dot" aria-hidden="true" />
                <span className="map-pin__label">{place.name}</span>
              </button>
            ))}
          </div>

          <div className="footprints__detail" aria-live="polite">
            <div className="footprints__card" key={active.id}>
              <p className="footprints__region">{active.region}</p>
              <h3 className="footprints__place">{active.name}</h3>
              <p className="footprints__blurb">{active.blurb}</p>
              <ul className="footprints__highlights">
                {active.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="footprints__events">
                <p className="footprints__events-label">On the record here</p>
                <ul>
                  {active.events.slice(0, 5).map((event) => (
                    <li key={event.slug}>
                      <Link href={`/events/${event.slug}`}>
                        <span>{event.name}</span>
                        <span className="footprints__events-date">{event.dateLabel}</span>
                        <ArrowUpRight aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
                {active.events.length > 5 ? (
                  <p className="footprints__more">
                    + {active.events.length - 5} more in the archive.{" "}
                    <Link href="/events" className="arrow-link">
                      Explore all events
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </p>
                ) : null}
              </div>
            </div>
            <p className="footprints__note">
              Stylised map, not to scale. Locations are shown only where the event record verifies them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
