import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import "../detail.css";

import GalleryLightbox from "@/components/events/GalleryLightbox";
import ShareButton from "@/components/events/ShareButton";
import {
  EVENTS,
  getAdjacentEvents,
  getEvent,
  getRelatedEvents,
  type FriendlyEvent,
} from "@/data/events";
import { SITE_URL, absoluteUrl } from "@/data/org";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return EVENTS.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return { title: "Event not found" };

  const path = `/events/${event.slug}`;
  const title = `${event.name} — ${event.dateLabel}`;
  return {
    title,
    description: event.summary,
    alternates: { canonical: path },
    keywords: [event.name, event.category, event.location || "Thane", "Friendly Faces", "Friendly Faces event"],
    openGraph: {
      type: "article",
      url: path,
      title: `${title} | Friendly Faces`,
      description: event.summary,
      publishedTime: event.date,
      section: event.category,
      images: [
        {
          url: event.cover.src,
          width: event.cover.w,
          height: event.cover.h,
          alt: event.cover.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Friendly Faces`,
      description: event.summary,
      images: [event.cover.src],
    },
  };
}

function buildEventJsonLd(event: FriendlyEvent) {
  const url = absoluteUrl(`/events/${event.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    url,
    startDate: event.date,
    endDate: event.date,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    description: event.summary,
    image: event.gallery.map((img) => absoluteUrl(img.src)),
    ...(event.location
      ? {
          location: {
            "@type": "Place",
            name: event.location,
            address: {
              "@type": "PostalAddress",
              addressLocality: event.location,
              addressRegion: "Maharashtra",
              addressCountry: "IN",
            },
          },
        }
      : {}),
    organizer: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Friendly Faces",
      url: SITE_URL,
    },
  };
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const related = getRelatedEvents(event.slug, 3);
  const { prev, next } = getAdjacentEvents(event.slug);
  const position = EVENTS.findIndex((e) => e.slug === event.slug) + 1;
  const paragraphs = event.description.split(/\n+/).filter((p) => p.trim().length > 0);

  return (
    <article className="event-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildEventJsonLd(event)) }} />

      {/* Hero + cover */}
      <header className="detail-hero theme-ink">
        <div className="shell">
          <nav className="crumbs crumbs--light" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/events">Explore Events</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{event.name}</span>
          </nav>

          <div className="detail-hero__top">
            <div className="detail-hero__tags">
              <span className="tag" data-cat={event.category}>
                {event.category}
              </span>
              <span className="detail-hero__dot" aria-hidden="true" />
              <time dateTime={event.date}>{event.dateLabel}</time>
              {event.location ? (
                <>
                  <span className="detail-hero__dot" aria-hidden="true" />
                  <span className="detail-hero__loc">
                    <MapPin aria-hidden="true" />
                    {event.location}
                  </span>
                </>
              ) : null}
            </div>
            <span className="detail-hero__pos" aria-label={`Event ${position} of ${EVENTS.length} in the archive`}>
              {String(position).padStart(2, "0")} <i>/</i> {EVENTS.length}
            </span>
          </div>

          <h1 className="detail-hero__title">{event.name}</h1>
          <p className="detail-hero__summary">{event.summary}</p>

          <figure className="detail-cover">
            <Image
              src={event.cover.src}
              alt={event.cover.alt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 90vw"
              className="detail-cover__img"
            />
            <figcaption className="detail-cover__tag">
              <span>{event.category}</span>
              <span>{event.dateLabel}</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* Body */}
      <div className="detail-body">
        <div className="shell detail-body__grid">
          <div className="detail-main">
            <section className="detail-story" aria-labelledby="story-heading">
              <div className="section-index">
                <b>01</b>
                <span>The story</span>
              </div>
              <h2 id="story-heading" className="detail-h2">
                What <em className="serif serif--orange">happened.</em>
              </h2>
              <div className="detail-story__text prose">
                {paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </section>

            {event.stats.length > 0 ? (
              <section className="detail-stats" aria-labelledby="stats-heading">
                <div className="section-index">
                  <b>02</b>
                  <span>On the record</span>
                </div>
                <h2 id="stats-heading" className="detail-h2">
                  By the <em className="serif serif--deep">numbers.</em>
                </h2>
                <div className="detail-stats__grid">
                  {event.stats.map((stat, i) => (
                    <div className="detail-stat" key={`${stat.label}-${i}`}>
                      <span className="detail-stat__num">
                        {stat.prefix || ""}
                        {stat.value.toLocaleString("en-IN")}
                        {stat.suffix || ""}
                      </span>
                      <span className="detail-stat__label">{stat.label}</span>
                      {stat.note ? <span className="detail-stat__note">{stat.note}</span> : null}
                    </div>
                  ))}
                </div>
                <p className="detail-stats__disclaimer">
                  Figures are reproduced from Friendly Faces&rsquo; own event records. Where a figure belongs to a wider
                  campaign, the note says so — we never claim it as our own.
                </p>
              </section>
            ) : null}

            {event.gallery.length > 1 ? (
              <section className="detail-gallery" aria-labelledby="gallery-heading">
                <div className="detail-gallery__head">
                  <div>
                    <div className="section-index">
                      <b>{event.stats.length > 0 ? "03" : "02"}</b>
                      <span>Gallery</span>
                    </div>
                    <h2 id="gallery-heading" className="detail-h2">
                      Frames from <em className="serif serif--deep">the day.</em>
                    </h2>
                  </div>
                  <p className="detail-gallery__hint">
                    {event.gallery.length} photos · select any frame for the fullscreen viewer
                  </p>
                </div>
                <GalleryLightbox images={event.gallery} skipFirst label={`${event.name} gallery`} />
              </section>
            ) : null}
          </div>

          <aside className="detail-aside" aria-label="Event details">
            <div className="detail-card">
              <h2 className="detail-card__title">At a glance</h2>
              <dl className="detail-card__list">
                <div>
                  <dt>Date</dt>
                  <dd>
                    <time dateTime={event.date}>{event.dateLabel}</time>
                  </dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>
                    <span className="tag" data-cat={event.category}>
                      {event.category}
                    </span>
                  </dd>
                </div>
                {event.location ? (
                  <div>
                    <dt>Location</dt>
                    <dd>{event.location}</dd>
                  </div>
                ) : null}
                <div>
                  <dt>Organised by</dt>
                  <dd>Friendly Faces, Thane</dd>
                </div>
              </dl>

              <div className="detail-card__actions">
                <ShareButton title={event.name} />
                <Link href="/events" className="detail-card__back">
                  <ArrowLeft aria-hidden="true" />
                  Back to all events
                </Link>
              </div>
            </div>

            <div className="detail-aside__cta">
              <p>Want to help with the next initiative like this one?</p>
              <Link href="/get-involved" className="arrow-link">
                Get involved
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Prev / next */}
      <nav className="detail-adjacent" aria-label="Adjacent events">
        <div className="shell detail-adjacent__grid">
          {prev ? (
            <Link href={`/events/${prev.slug}`} className="detail-adjacent__link detail-adjacent__link--prev" rel="prev">
              <span className="detail-adjacent__label">
                <ArrowLeft aria-hidden="true" /> Previous chapter
              </span>
              <span className="detail-adjacent__name">{prev.name}</span>
              <span className="detail-adjacent__meta">
                {prev.dateLabel} · {prev.category}
              </span>
            </Link>
          ) : (
            <Link href="/events" className="detail-adjacent__link detail-adjacent__link--prev">
              <span className="detail-adjacent__label">
                <ArrowLeft aria-hidden="true" /> Back to the archive
              </span>
              <span className="detail-adjacent__name">Explore all {EVENTS.length} events</span>
              <span className="detail-adjacent__meta">2021 — 2026</span>
            </Link>
          )}
          {next ? (
            <Link href={`/events/${next.slug}`} className="detail-adjacent__link detail-adjacent__link--next" rel="next">
              <span className="detail-adjacent__label">
                Next chapter <ArrowRight aria-hidden="true" />
              </span>
              <span className="detail-adjacent__name">{next.name}</span>
              <span className="detail-adjacent__meta">
                {next.dateLabel} · {next.category}
              </span>
            </Link>
          ) : (
            <Link href="/events" className="detail-adjacent__link detail-adjacent__link--next">
              <span className="detail-adjacent__label">
                Back to the archive <ArrowRight aria-hidden="true" />
              </span>
              <span className="detail-adjacent__name">Explore all {EVENTS.length} events</span>
              <span className="detail-adjacent__meta">2021 — 2026</span>
            </Link>
          )}
        </div>
      </nav>

      {/* Related */}
      {related.length > 0 ? (
        <section className="detail-related" aria-labelledby="related-heading">
          <div className="shell">
            <div className="detail-related__head">
              <div>
                <div className="section-index">
                  <b>Next</b>
                  <span>Keep exploring</span>
                </div>
                <h2 id="related-heading" className="detail-related__title">
                  More chapters from <em className="serif serif--orange">the archive.</em>
                </h2>
              </div>
              <Link href="/events" className="arrow-link">
                All {EVENTS.length} events
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>

            <div className="detail-related__grid">
              {related.map((item) => (
                <article className="related-card" key={item.slug}>
                  <Link href={`/events/${item.slug}`} className="related-card__link" aria-label={`${item.name}, ${item.dateLabel}`}>
                    <div className="related-card__media">
                      <Image
                        src={item.cover.src}
                        alt={item.cover.alt}
                        fill
                        sizes="(max-width: 800px) 90vw, 31vw"
                        className="related-card__img"
                      />
                      <span className="related-card__arrow" aria-hidden="true">
                        <ArrowUpRight />
                      </span>
                    </div>
                    <div className="related-card__meta">
                      <span className="tag" data-cat={item.category}>
                        {item.category}
                      </span>
                      <span>{item.dateLabel}</span>
                    </div>
                    <h3>{item.name}</h3>
                    <p>{item.summary}</p>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}
