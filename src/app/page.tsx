import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import "./home.css";

import { LogoMark } from "@/components/ui/Logo";
import HeroSection from "@/components/home/HeroSection";
import ValuesAccordion from "@/components/home/ValuesAccordion";
import WorkRail from "@/components/home/WorkRail";
import FootprintsMap, { type Place } from "@/components/home/FootprintsMap";
import {
  COMMITMENTS,
  FOOTPRINTS,
  GIVE_WAYS,
  IMPACT_STATS,
  MANIFESTO,
  MILESTONES,
  MISSION,
  VISION,
  WHY_REASONS,
} from "@/data/content";
import { EVENTS, getEvent, TOTAL_EVENTS } from "@/data/events";
import { ACHIEVEMENTS } from "@/data/achievements";

export const metadata: Metadata = {
  title: "Friendly Faces — Every face deserves a reason to smile.",
  description:
    "Friendly Faces is a youth-led social organization in Vartak Nagar, Thane West. Explore 15 documented initiatives, 2021–2026: blood donation camps, eye check-ups, flood relief, cleanliness drives, Dashavatar and heritage work.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "Friendly Faces — Every face deserves a reason to smile.",
    description:
      "A youth-led social organization from Thane. Health camps, environment drives, relief work and cultural programmes — all on the record.",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "Friendly Faces — every face deserves a reason to smile." }],
  },
};

/* ------------------------------- helpers ------------------------------- */

function Kicker({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "lime" }) {
  return <p className={`kicker${tone === "lime" ? " kicker--lime" : ""}`}>{children}</p>;
}

function renderManifesto(text: string) {
  let highlightIndex = 0;
  let active = false;
  const out: { word: string; tone: "" | "hl--1" | "hl--2" }[] = [];
  text.split(/\s+/).forEach((raw) => {
    let word = raw;
    if (word.includes("{")) {
      active = true;
      word = word.replace("{", "");
    }
    let closes = false;
    if (word.includes("}")) {
      closes = true;
      word = word.replace("}", "");
    }
    const tone = active ? (highlightIndex % 2 === 0 ? "hl--1" : "hl--2") : "";
    out.push({ word, tone });
    if (closes) {
      active = false;
      highlightIndex += 1;
    }
  });
  return out;
}

function Words({ text, highlights = [], tone = "hl-lime" }: { text: string; highlights?: string[]; tone?: string }) {
  const clean = (w: string) => w.replace(/[^a-zA-Z]/g, "").toLowerCase();
  const set = new Set(highlights.map(clean));
  return (
    <>
      {text.split(/\s+/).map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {/* Keep the space outside the inline-block word so browsers don't trim it */}
          <span className={`w${set.has(clean(word)) ? ` ${tone}` : ""}`}>{word}</span>{" "}
        </Fragment>
      ))}
    </>
  );
}

const STAT_THEMES = ["ink", "lime", "orange", "white", "deep", "green"] as const;

/* ------------------------------- page ------------------------------- */

export default function HomePage() {
  const manifestoWords = renderManifesto(MANIFESTO);
  const places: Place[] = FOOTPRINTS.map((place) => ({
    ...place,
    events: place.eventSlugs
      .map((slug) => EVENTS.find((e) => e.slug === slug))
      .filter((e): e is NonNullable<typeof e> => Boolean(e))
      .map((e) => ({ slug: e.slug, name: e.name, dateLabel: e.dateLabel })),
  }));
  const railEvents = [
    "dashavatar-2026",
    "raigad-killa-mahotsva",
    "save-sgnp",
    "isha-eye-checkup",
    "chiplun-flood-relief-camp",
    "3rd-blood-donation-camp",
  ]
    .map((slug) => getEvent(slug))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));
  const recognition = ["wamanrao-thank-you-letter-2021", "thane-vaibhav-2022", "sainath-felicitation-2023", "wamanrao-certificate-2026"]
    .map((slug) => ACHIEVEMENTS.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div className="home">
      {/* ============================ 01 · HERO ============================ */}
      <HeroSection />

      {/* ========================== 02 · MANIFESTO ========================== */}
      <section id="manifesto" className="manifesto" aria-labelledby="manifesto-title">
        <div className="shell manifesto__grid">
          <aside className="manifesto__rail" data-anim="fade">
            <div>
              <Kicker tone="lime">A note from the team</Kicker>
              <h2 id="manifesto-title" className="manifesto__label">
                Manifesto
              </h2>
            </div>
            <p className="manifesto__place">
              Vartak Nagar, Thane West
              <br />
              Maharashtra · 2026
            </p>
          </aside>

          <div className="manifesto__body">
            <p className="manifesto__text" data-anim="words">
              {manifestoWords.map((item, i) => (
                <Fragment key={`${item.word}-${i}`}>
                  <span className={`w${item.tone ? ` ${item.tone}` : ""}`}>{item.word}</span>{" "}
                </Fragment>
              ))}
            </p>
            <div className="manifesto__foot" data-anim="fade">
              <div className="manifesto__sign">
                <LogoMark className="manifesto__mark" decorative />
                <span>
                  The Friendly Faces team
                  <small>Vartak Nagar, Thane West</small>
                </span>
              </div>
              <Link href="/about#our-story" className="arrow-link manifesto__link">
                Read our story
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================== 03 · OUR STORY =========================== */}
      <section id="our-story" className="story" aria-labelledby="story-title">
        <div className="shell">
          <div className="story__top">
            <div>
              <Kicker>Our story · Since May 2021</Kicker>
              <h2 id="story-title" className="display story__title" data-anim="lines">
                <span className="line">
                  <span>It started with</span>
                </span>
                <span className="line">
                  <span>a storm. And a few</span>
                </span>
                <span className="line">
                  <span>
                    people who <em className="serif serif--orange">showed up.</em>
                  </span>
                </span>
              </h2>
            </div>
            <p className="story__standfirst" data-anim="fade">
              Five years, one habit: notice a need close to home, then keep showing up.
            </p>
          </div>

          <div className="story__body">
            <div className="story__visual">
              <div className="story__img story__img--main" data-anim="clip" data-radius="24px">
                <Image
                  src="/assets/events/tree-plantation-drive/01.webp"
                  alt="A Friendly Faces volunteer planting a sapling in the restored garden, May 2021"
                  fill
                  sizes="(max-width: 900px) 74vw, 30vw"
                  style={{ objectPosition: "center 38%" }}
                />
              </div>
              <div className="story__img story__img--small" data-anim="clip" data-radius="18px" data-delay="0.15">
                <Image
                  src="/assets/events/chiplun-flood-relief-camp/01.webp"
                  alt="Relief material being distributed to families affected by the Chiplun floods, July 2021"
                  fill
                  sizes="(max-width: 900px) 46vw, 19vw"
                  style={{ objectPosition: "center 45%" }}
                />
              </div>
              <span className="story__tag">
                <i aria-hidden="true" />
                May 2021 · Where it began
              </span>
            </div>

            <div className="story__content">
              <div className="story__lead prose" data-anim="fade">
                <p>
                  In May 2021, a severe storm uprooted trees, damaged a residential garden and disturbed local bird
                  habitats in Thane. Instead of waiting for someone else to fix it, a group of friends cleared the
                  debris and planted tulsi, coconut, neem and jasmine saplings. That was our first day as Friendly
                  Faces.
                </p>
                <p>
                  Two months later, with COVID-19 disrupting regular blood donations, we coordinated our first camp
                  with Wamanrao Blood Bank. When floods hit Chiplun and Khed, we packed roughly 50 relief kits and
                  arranged transport across the Konkan. What began as one repaired garden became a habit of showing
                  up — through festivals, eye camps, classrooms, forests and fort celebrations.
                </p>
              </div>

              <ol className="story__timeline" data-anim="stagger">
                {MILESTONES.map((m) => (
                  <li className="milestone" key={m.year} data-stagger-item>
                    <span className="milestone__year">{m.year}</span>
                    <p>{m.text}</p>
                  </li>
                ))}
              </ol>

              <div className="story__actions" data-anim="fade">
                <Link href="/about#our-story" className="btn btn--ghost">
                  Read the full story
                  <ArrowUpRight aria-hidden="true" />
                </Link>
                <Link href="/events" className="arrow-link">
                  Explore all {TOTAL_EVENTS} events
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================== 04 · WHY FRIENDLY FACES ======================== */}
      <section className="why" aria-labelledby="why-title">
        <div className="shell">
          <div className="why__head">
            <div>
              <Kicker>Why Friendly Faces</Kicker>
              <h2 id="why-title" className="display why__title" data-anim="lines">
                <span className="line">
                  <span>Not a giant.</span>
                </span>
                <span className="line">
                  <span>
                    <em className="serif serif--deep">Just</em> determined
                  </span>
                </span>
                <span className="line">
                  <span>to keep showing up.</span>
                </span>
              </h2>
            </div>
            <p className="why__intro" data-anim="fade">
              We are young, local and stubborn about follow-through. Three things shape how we choose what to do next
              — and how we do it.
            </p>
          </div>

          <div className="why__grid">
            {WHY_REASONS.map((reason, i) => (
              <article
                className={`reason reason--${reason.accent}`}
                key={reason.index}
                data-anim="fade"
                data-delay={String(i * 0.07)}
              >
                <div className="reason__top">
                  <span className="reason__num" aria-hidden="true">
                    {reason.index}
                  </span>
                  <span className="reason__tag">{reason.tag}</span>
                </div>
                <h3>{reason.title}</h3>
                <p className="reason__body">{reason.body}</p>
                <span className="reason__rule" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== 05 · MISSION & VISION ======================== */}
      <section id="mission-vision" className="mv" aria-labelledby="mv-title">
        <div className="shell">
          <div className="mv__head">
            <div>
              <Kicker>Mission &amp; Vision</Kicker>
              <h2 id="mv-title" className="display mv__title" data-anim="lines">
                <span className="line">
                  <span>
                    What we&rsquo;re <em className="serif serif--deep">here for.</em>
                  </span>
                </span>
              </h2>
            </div>
            <p className="mv__lede" data-anim="fade">
              Two sentences that decide every project we say yes to.
            </p>
          </div>

          <div className="mv__grid">
            <article className="mv-panel mv-panel--mission" data-anim="fade">
              <div className="mv-panel__meta">
                <span className="mv-panel__no">01</span>
                <span>Our Mission</span>
              </div>
              <blockquote className="mv-panel__quote" data-anim="words">
                <Words text={MISSION} highlights={["health,", "environment,", "culture", "dignity"]} />
              </blockquote>
              <div className="mv-panel__foot">
                <span>Health · Environment · Culture · Dignity</span>
                <span>Everyday kindness → consistent action</span>
              </div>
            </article>

            <article className="mv-panel mv-panel--vision" data-anim="fade" data-delay="0.1">
              <div className="mv-panel__meta">
                <span className="mv-panel__no">02</span>
                <span>Our Vision</span>
              </div>
              <blockquote className="mv-panel__quote" data-anim="words">
                <Words text={VISION} highlights={["smile", "play"]} tone="hl-ink" />
              </blockquote>
              <div className="mv-panel__foot">
                <span>Every face · A reason to smile</span>
                <span>And a part to play in someone else&rsquo;s</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ========================== 06 · CORE VALUES ========================== */}
      <section id="core-values" className="values-section" aria-labelledby="values-title">
        <div className="shell values-section__grid">
          <div className="values-section__lead">
            <Kicker>Core values</Kicker>
            <h2 id="values-title" className="display values-section__title" data-anim="lines">
              <span className="line">
                <span>Four things we</span>
              </span>
              <span className="line">
                <span>
                  <em className="serif serif--orange">refuse</em> to
                </span>
              </span>
              <span className="line">
                <span>compromise on.</span>
              </span>
            </h2>
            <p className="values-section__intro" data-anim="fade">
              Open any row to read what it means in practice. These are the tests we apply before saying yes to a new
              initiative.
            </p>
            <figure className="values-section__photo" data-anim="clip" data-radius="22px">
              <Image
                src="/assets/events/old-age-home-visit/01.webp"
                alt="Friendly Faces volunteers sharing a meal and conversation with senior residents at an old-age home in Thane"
                fill
                sizes="(max-width: 980px) 92vw, 34vw"
                style={{ objectPosition: "center 42%" }}
              />
              <figcaption>
                <span>In practice</span>
                Listening first, at an old-age home visit in Thane.
              </figcaption>
            </figure>
          </div>

          <div className="values-section__list">
            <ValuesAccordion />
          </div>
        </div>
      </section>

      {/* ======================= 07 · WHAT WE STAND FOR ======================= */}
      <section className="stand" aria-labelledby="stand-title">
        <div className="shell">
          <div className="stand__head">
            <div>
              <Kicker tone="lime">What we stand for</Kicker>
              <h2 id="stand-title" className="display stand__title" data-anim="lines">
                <span className="line">
                  <span>Six promises we make</span>
                </span>
                <span className="line">
                  <span>to our city — and to</span>
                </span>
                <span className="line">
                  <span>
                    <em className="serif serif--lime">each other.</em>
                  </span>
                </span>
              </h2>
            </div>
            <p className="stand__aside" data-anim="fade">
              Print them, test us against them, hold us to them.
            </p>
          </div>

          <ol className="stand__grid" data-anim="stagger">
            {COMMITMENTS.map((item) => (
              <li key={item.index} className="stand__item" data-stagger-item>
                <span className="stand__num">{item.index}</span>
                <h3>{item.keyword}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ======================== 08 · IMPACT IN NUMBERS ======================== */}
      <section className="stats" aria-labelledby="stats-title">
        <div className="shell">
          <div className="stats__head">
            <div>
              <Kicker>Impact in numbers</Kicker>
              <h2 id="stats-title" className="display stats__title" data-anim="lines">
                <span className="line">
                  <span>Small acts.</span>
                </span>
                <span className="line">
                  <span>
                    <em className="serif serif--orange">Real</em> numbers.
                  </span>
                </span>
              </h2>
            </div>
            <div className="stats__aside" data-anim="fade">
              <p className="stats__lead">
                No rounded-up heroics. Every figure below comes from our own programme records or a named recognition
                document — approximate totals are marked with a tilde.
              </p>
              <div className="stats__note">
                <LogoMark className="stats__mark" decorative />
                <p>
                  Figures cover May 2021 – November 2026. Blood-donation patient numbers are described as potential
                  benefit through component separation, not confirmed outcomes.
                </p>
              </div>
              <Link href="/events" className="arrow-link">
                See the evidence
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="stats__bento" data-anim="counter">
            {IMPACT_STATS.map((stat, i) => (
              <article
                className={`stat-card stat-card--${STAT_THEMES[i] ?? "white"}`}
                key={stat.label}
                data-anim="fade"
                data-delay={String(i * 0.06)}
              >
                <div className="stat-card__top">
                  <span className="stat-card__num">
                    <span data-count={stat.value} data-prefix={stat.prefix} data-suffix={stat.suffix}>
                      {`${stat.prefix}${stat.value}${stat.suffix}`}
                    </span>
                  </span>
                  <span className="stat-card__index">{String(i + 1).padStart(2, "0")} / 06</span>
                </div>
                <div className="stat-card__bottom">
                  <h3>{stat.label}</h3>
                  <p>{stat.body}</p>
                  <span className="stat-card__source">{stat.source}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== 09 · EXPLORE OUR WORK ======================== */}
      <WorkRail events={railEvents} total={TOTAL_EVENTS} />

      {/* ========================= 10 · OUR FOOTPRINTS ========================= */}
      <FootprintsMap places={places} />

      {/* ========================== 11 · RECOGNITION ========================== */}
      <section className="recognition" aria-labelledby="recognition-title">
        <div className="shell">
          <div className="recognition__head">
            <div>
              <Kicker>Recognition</Kicker>
              <h2 id="recognition-title" className="display recognition__title" data-anim="lines">
                <span className="line">
                  <span>We didn&rsquo;t do it for</span>
                </span>
                <span className="line">
                  <span>
                    the <em className="serif serif--orange">certificates.</em>
                  </span>
                </span>
              </h2>
            </div>
            <div className="recognition__aside" data-anim="fade">
              <p>
                But when a blood bank, a newspaper or a 35-year-old community institution takes the time to write it
                down, we keep the record. Here are four pieces of evidence — shown as they are.
              </p>
              <Link href="/achievements" className="arrow-link">
                See all recognition
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="recognition__grid" data-anim="stagger">
            {recognition.map((item) => (
              <Link
                key={item.slug}
                href={`/achievements#${item.slug}`}
                className="rec-card"
                data-stagger-item
                aria-label={`${item.title} — ${item.issuer}, ${item.dateLabel}. View in the recognition gallery.`}
              >
                <div className="rec-card__frame">
                  <span className="rec-card__tab">{item.type}</span>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1000px) 44vw, 23vw"
                    style={{ objectFit: "contain" }}
                  />
                  <span className="rec-card__view">
                    View evidence
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </div>
                <div className="rec-card__meta">
                  <span className="rec-card__date">{item.dateLabel}</span>
                  <h3>{item.title}</h3>
                  <p>{item.issuer}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 12 · EVERYONE HAS SOMETHING TO GIVE ==================== */}
      <section className="give" aria-labelledby="give-title">
        <div className="shell">
          <div className="give__head">
            <div>
              <Kicker>Everyone has something to give</Kicker>
              <h2 id="give-title" className="display give__title" data-anim="lines">
                <span className="line">
                  <span>You don&rsquo;t need a lot.</span>
                </span>
                <span className="line">
                  <span>
                    You just need to <em className="serif serif--deep">start.</em>
                  </span>
                </span>
              </h2>
            </div>
            <p className="give__intro" data-anim="fade">
              Six ways people already help Friendly Faces — pick the one that sounds most like you. Every path leads to
              a real person, not a form.
            </p>
          </div>

          <div className="give__grid" data-anim="stagger">
            {GIVE_WAYS.map((way) => (
              <Link
                key={way.index}
                href={`/get-involved#${way.action}`}
                className="give-tile"
                data-accent={way.accent}
                data-stagger-item
              >
                <div className="give-tile__top">
                  <span className="give-tile__num">{way.index}</span>
                  <span className="give-tile__arrow" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </div>
                <h3>{way.title}</h3>
                <p>{way.body}</p>
              </Link>
            ))}
          </div>

          <div className="give__foot" data-anim="fade">
            <p>
              <strong>Not sure where you fit?</strong> Tell us what you enjoy and we&rsquo;ll find a place.
            </p>
            <Link href="/get-involved" className="arrow-link">
              See how to get involved
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
