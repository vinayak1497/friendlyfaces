import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import "./events.css";

import EventsExplorer from "@/components/events/EventsExplorer";
import { EVENTS, TOTAL_EVENTS } from "@/data/events";
import { ORG, absoluteUrl } from "@/data/org";

export const metadata: Metadata = {
  title: "Explore Events — Fifteen Times We Showed Up",
  description:
    "Browse every documented Friendly Faces initiative from 2021 to 2026: blood donation camps, eye check-ups, flood relief in Chiplun and Khed, Thane station cleanups, Save SGNP, Dashavatar and Raigad Killa Mahotsva.",
  alternates: { canonical: "/events" },
  openGraph: {
    url: "/events",
    title: "Explore Events — Friendly Faces",
    description:
      "Fifteen documented initiatives across Thane, Chiplun, Khed and Raigad — filter by category, year or keyword.",
    images: [{ url: "/og/events.jpg", width: 1200, height: 630, alt: "Friendly Faces event archive, 2021–2026." }],
  },
  twitter: { card: "summary_large_image", images: ["/og/events.jpg"] },
};

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Explore Events — Friendly Faces",
  url: absoluteUrl("/events"),
  description: "The documented Friendly Faces event archive, 2021–2026.",
  isPartOf: { "@id": `${absoluteUrl("/")}#website` },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: EVENTS.length,
    itemListElement: EVENTS.map((event, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(`/events/${event.slug}`),
      name: event.name,
    })),
  },
};

export default function EventsPage() {
  const firstYear = 2021;
  const lastYear = 2026;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }} />

      <section className="archive-hero theme-ink" aria-labelledby="archive-title">
        <div className="shell">
          <nav className="crumbs crumbs--light" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/about">Our Work</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Explore Events</span>
          </nav>

          <div className="archive-hero__meta">
            <p className="eyebrow eyebrow--green">Our Work · On the record</p>
            <p className="archive-hero__count">
              <strong>{TOTAL_EVENTS}</strong> documented initiatives
              <span aria-hidden="true"> · </span>
              {firstYear}–{lastYear}
            </p>
          </div>

          <h1 id="archive-title" className="archive-hero__title">
            Every time we <em className="serif serif--lime">showed up.</em>
          </h1>

          <div className="archive-hero__bottom">
            <p className="archive-hero__lead">
              Not just the highlight reel. Blood camps, flooded streets, festival stages, forest chains and fort
              tables — fifteen dated, photographed chapters from our first five years.
            </p>
            <div className="archive-hero__actions">
              <a href="#archive" className="btn btn--lime">
                Browse the archive
                <ArrowDown aria-hidden="true" />
              </a>
              <Link href="/achievements" className="btn btn--ghost-light">
                Recognition
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="archive-hero__years" aria-hidden="true">
            {["2021", "2022", "2023", "2025", "2026"].map((y) => (
              <span key={y}>{y}</span>
            ))}
            <i />
          </div>
        </div>
      </section>

      <div id="archive" className="archive-body">
        <Suspense
          fallback={
            <div className="shell explorer-fallback" role="status" aria-live="polite">
              <p>Loading the archive…</p>
              <noscript>
                <p>
                  Filters need JavaScript. You can still read every event from the <Link href="/events#archive">event list</Link>.
                </p>
              </noscript>
            </div>
          }
        >
          <EventsExplorer events={EVENTS} />
        </Suspense>
      </div>

      <section className="archive-cta" aria-labelledby="archive-cta-title">
        <div className="shell archive-cta__inner">
          <div>
            <p className="eyebrow eyebrow--green">Be part of the next chapter</p>
            <h2 id="archive-cta-title">
              The next entry could have <em className="serif serif--orange">your name</em> in it.
            </h2>
          </div>
          <div className="archive-cta__side">
            <p>
              Volunteers, performers, donors, designers and neighbours who simply tell a friend — that is how every
              event on this page began.
            </p>
            <div className="archive-cta__actions">
              <Link href="/get-involved" className="btn">
                Get involved
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <a href={ORG.phone.href} className="btn btn--ghost">
                Call {ORG.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
