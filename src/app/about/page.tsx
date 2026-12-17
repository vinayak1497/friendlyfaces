import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import "../pages.css";

import { CORE_VALUES, MISSION, STORY_CHAPTERS, VISION } from "@/data/content";
import { EVENTS, getEvent, TOTAL_EVENTS } from "@/data/events";
import { FOCUS_AREAS, ORG, absoluteUrl } from "@/data/org";
import { TEAM_NAMES } from "@/data/team";

export const metadata: Metadata = {
  title: "About Us — A Youth-Led Habit of Showing Up",
  description:
    "Friendly Faces is a youth-led social organization from Vartak Nagar, Thane West. Read our story from a storm-hit garden in 2021 to 15 documented initiatives, our mission, vision, core values and six areas of focus.",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
    title: "About Friendly Faces — A Youth-Led Habit of Showing Up",
    description:
      "From a storm-hit garden in 2021 to health camps, flood relief, forest advocacy and folk theatre across Maharashtra.",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "Friendly Faces — every face deserves a reason to smile." }],
  },
  twitter: { card: "summary_large_image", images: ["/og/home.jpg"] },
};

const teamHeroEvent = getEvent("1st-blood-donation-camp");

const subnav = [
  { label: "Our Story", href: "#our-story" },
  { label: "Mission & Vision", href: "#mission-vision" },
  { label: "Core Values", href: "#core-values" },
  { label: "Areas of Focus", href: "#areas-of-focus" },
  { label: "Our Team", href: "/about/team" },
];

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Friendly Faces",
  url: absoluteUrl("/about"),
  description:
    "The story, mission, vision, core values and areas of focus of Friendly Faces, a youth-led social organization in Vartak Nagar, Thane West.",
  about: { "@id": `${absoluteUrl("/")}#organization` },
  mainEntity: {
    "@type": "Organization",
    "@id": `${absoluteUrl("/")}#organization`,
    name: ORG.name,
    foundingDate: "2021",
    foundingLocation: "Thane, Maharashtra, India",
  },
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />

      {/* Hero */}
      <section className="about-hero" aria-labelledby="about-title">
        <div className="shell">
          <nav className="crumbs crumbs--light" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About Us</span>
          </nav>

          <div className="about-hero__grid">
            <div className="about-hero__copy">
              <p className="eyebrow eyebrow--light">About Friendly Faces · Thane</p>
              <h1 id="about-title" className="about-hero__title">
                A youth-led habit of <em className="serif serif--lime">showing up.</em>
              </h1>
              <p className="about-hero__lead">
                Friendly Faces is a youth-led social organization from Vartak Nagar, Thane West. Since May 2021 we
                have turned everyday kindness into consistent community action — health camps, flood relief, cleanups,
                forest advocacy, visits with senior residents and folk theatre on stage.
              </p>
              <div className="about-hero__actions">
                <a href="#our-story" className="btn btn--lime">
                  Read our story
                  <ArrowDown aria-hidden="true" />
                </a>
                <Link href="/about/team" className="btn btn--ghost-light">
                  Meet the team
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
              <dl className="about-hero__facts">
                <div>
                  <dt>Founded</dt>
                  <dd>May 2021</dd>
                </div>
                <div>
                  <dt>Home base</dt>
                  <dd>Vartak Nagar, Thane West</dd>
                </div>
                <div>
                  <dt>Documented initiatives</dt>
                  <dd>{TOTAL_EVENTS}, 2021–2026</dd>
                </div>
                <div>
                  <dt>Team</dt>
                  <dd>{TEAM_NAMES.length} young people</dd>
                </div>
              </dl>
            </div>

            <figure className="about-hero__figure">
              <div className="about-hero__arch">
                {teamHeroEvent ? (
                  <Image
                    src={teamHeroEvent.cover.src}
                    alt={teamHeroEvent.cover.alt}
                    fill
                    priority
                    sizes="(max-width: 900px) 88vw, 38vw"
                    style={{ objectPosition: "center 30%" }}
                  />
                ) : null}
              </div>
              <figcaption>
                <span>01</span>
                Volunteers at our first blood donation camp, July 2021.
              </figcaption>
              <span className="about-hero__stamp" aria-hidden="true">
                <em>FF</em>
                <small>Thane · 2021</small>
              </span>
            </figure>
          </div>
        </div>
      </section>

      {/* Local sub-navigation */}
      <nav className="about-subnav" aria-label="On this page">
        <div className="shell about-subnav__inner">
          <span className="about-subnav__label">On this page</span>
          <ul>
            {subnav.map((item) => (
              <li key={item.href}>
                <Link href={item.href.includes("/") ? item.href : `/about${item.href}`}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* 01 · Our Story */}
      <section id="our-story" className="about-story" aria-labelledby="our-story-title">
        <div className="shell">
          <div className="about-story__head">
            <div>
              <div className="section-index">
                <b>01</b>
                <span>Our Story</span>
              </div>
              <h2 id="our-story-title" className="display" data-anim="lines">
                <span className="line">
                  <span>It began with a garden.</span>
                </span>
                <span className="line">
                  <span>
                    It grew into a <em className="serif serif--orange">habit.</em>
                  </span>
                </span>
              </h2>
            </div>
            <p className="about-story__intro" data-anim="fade">
              Four chapters, one city, and a widening circle of people who decided to do something small — then do it
              again. Every date and detail below is drawn from our own event records.
            </p>
          </div>

          <div className="chapters">
            {STORY_CHAPTERS.map((chapter, i) => {
              const coverEvent = getEvent(chapter.eventSlugs[0]);
              const linked = chapter.eventSlugs
                .map((slug) => EVENTS.find((e) => e.slug === slug))
                .filter((e): e is NonNullable<typeof e> => Boolean(e));
              return (
                <article className="chapter" key={chapter.kicker}>
                  <div className="chapter__side">
                    <span className="chapter__year">{chapter.year}</span>
                    <span className="chapter__kicker">{chapter.kicker}</span>
                  </div>
                  <div className="chapter__content" data-anim="fade">
                    <h3 className="chapter__title">{chapter.title}</h3>
                    <p className="chapter__body">{chapter.body}</p>
                    <ul className="chapter__links" aria-label={`Events from ${chapter.year}`}>
                      {linked.map((event) => (
                        <li key={event.slug}>
                          <Link href={`/events/${event.slug}`}>
                            <i data-cat={event.category} aria-hidden="true" />
                            {event.name}
                            <ArrowUpRight aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {coverEvent ? (
                    <Link
                      href={`/events/${coverEvent.slug}`}
                      className="chapter__media"
                      data-anim="clip"
                      data-radius="22px"
                      aria-label={`View ${coverEvent.name} — ${coverEvent.dateLabel}`}
                    >
                      <Image
                        src={coverEvent.cover.src}
                        alt={coverEvent.cover.alt}
                        fill
                        sizes="(max-width: 900px) 92vw, 30vw"
                        style={{ objectPosition: "center 35%" }}
                      />
                      <span className="chapter__media-tag">
                        {String(i + 1).padStart(2, "0")} · {coverEvent.dateLabel}
                      </span>
                    </Link>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02 · Mission & Vision */}
      <section id="mission-vision" className="about-mv theme-ink" aria-labelledby="about-mv-title">
        <div className="shell about-mv__grid">
          <div className="about-mv__left">
            <div className="section-index">
              <b>02</b>
              <span>Mission &amp; Vision</span>
            </div>
            <h2 id="about-mv-title" className="about-mv__heading" data-anim="lines">
              <span className="line">
                <span>What we&rsquo;re</span>
              </span>
              <span className="line">
                <span>
                  <em className="serif serif--lime">here for.</em>
                </span>
              </span>
            </h2>
            <p className="about-mv__note" data-anim="fade">
              Two sentences we keep coming back to whenever we decide what to take on next.
            </p>
          </div>

          <div className="about-mv__right">
            <article className="about-mv__panel about-mv__panel--mission">
              <div className="about-mv__panel-top">
                <span>01</span>
                <span>Our Mission</span>
              </div>
              <blockquote>{MISSION}</blockquote>
              <div className="about-mv__panel-foot">
                <span>Health</span>
                <span>Environment</span>
                <span>Culture</span>
                <span>Dignity</span>
              </div>
            </article>

            <article className="about-mv__panel about-mv__panel--vision">
              <div className="about-mv__panel-top">
                <span>02</span>
                <span>Our Vision</span>
              </div>
              <blockquote>{VISION}</blockquote>
              <div className="about-mv__panel-foot">
                <span>Every face</span>
                <span>A reason to smile</span>
                <span>A part to play</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 03 · Core Values */}
      <section id="core-values" className="about-values section--paper" aria-labelledby="about-values-title">
        <div className="shell">
          <div className="about-values__head">
            <div>
              <div className="section-index">
                <b>03</b>
                <span>Core Values</span>
              </div>
              <h2 id="about-values-title" className="display">
                Four tests we apply <em className="serif serif--deep">before saying yes.</em>
              </h2>
            </div>
            <p data-anim="fade">
              These are not wall posters. They are the questions we ask when a new idea, partner or invitation comes
              our way.
            </p>
          </div>

          <div className="about-values__grid" data-anim="stagger">
            {CORE_VALUES.map((value) => (
              <article key={value.index} className="about-value" data-accent={value.accent} data-stagger-item>
                <div className="about-value__top">
                  <span className="about-value__num">{value.index}</span>
                  <span className="about-value__dot" aria-hidden="true" />
                </div>
                <h3>{value.title}</h3>
                <p className="about-value__sub">{value.subtitle}</p>
                <p className="about-value__body">{value.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · Areas of Focus */}
      <section id="areas-of-focus" className="about-areas" aria-labelledby="areas-title">
        <div className="shell">
          <div className="about-areas__head">
            <div>
              <div className="section-index">
                <b>04</b>
                <span>Areas of Focus</span>
              </div>
              <h2 id="areas-title" className="display" data-anim="lines">
                <span className="line">
                  <span>Six areas.</span>
                </span>
                <span className="line">
                  <span>
                    One instinct: <em className="serif serif--orange">notice, then act.</em>
                  </span>
                </span>
              </h2>
            </div>
            <p className="about-areas__intro" data-anim="fade">
              Our work is not a single programme. It follows where our city and our neighbours need people to show up
              — and each area below links straight to the events that prove it.
            </p>
          </div>

          <div className="areas-grid" data-anim="stagger">
            {FOCUS_AREAS.map((area) => (
              <article key={area.slug} id={area.slug} className="area-card" data-accent={area.accent} data-stagger-item>
                <div className="area-card__top">
                  <span className="area-card__index">{area.index}</span>
                  <span className="area-card__bar" aria-hidden="true" />
                </div>
                <h3>{area.title}</h3>
                <p className="area-card__short">{area.short}</p>
                <p className="area-card__desc">{area.description}</p>
                <ul className="area-card__links" aria-label={`Events in ${area.title}`}>
                  {area.eventSlugs.slice(0, 4).map((slug) => {
                    const event = getEvent(slug);
                    if (!event) return null;
                    return (
                      <li key={slug}>
                        <Link href={`/events/${event.slug}`}>
                          {event.name}
                          <ArrowUpRight aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                {area.eventSlugs.length > 4 ? (
                  <p className="area-card__more">+ {area.eventSlugs.length - 4} more in the archive</p>
                ) : null}
              </article>
            ))}
          </div>

          <p className="about-areas__foot" data-anim="fade">
            Explore all {TOTAL_EVENTS} documented initiatives in the{" "}
            <Link href="/events" className="arrow-link">
              event archive
              <ArrowRight aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* Team band */}
      <section className="about-team-band" aria-labelledby="about-team-title">
        <div className="shell about-team-band__inner">
          <div>
            <p className="eyebrow">Our Team</p>
            <h2 id="about-team-title">
              Eleven names behind <em className="serif">the work.</em>
            </h2>
          </div>
          <div className="about-team-band__side">
            <p>
              Friendly Faces is a youth-led collective from Thane. We publish our roll call exactly as the team shared
              it — no invented titles, bios or stock portraits.
            </p>
            <div className="about-team-band__actions">
              <Link href="/about/team" className="btn">
                Meet the team
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/get-involved" className="btn btn--ghost">
                Get involved
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
