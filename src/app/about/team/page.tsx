import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import "../../pages.css";

import { TEAM_NAMES } from "@/data/team";
import { ORG, absoluteUrl } from "@/data/org";

export const metadata: Metadata = {
  title: "Our Team — Eleven Names, One Team",
  description:
    "Meet the eleven people behind Friendly Faces: Vinayak Kundar, Yadnya Reddy, Jayesh Sinagare, Tejas Gadam, Nishant Deshmukh, Hrithik Gadam, Dhiren Poojary, Atharva Palande, Tanmay Sawant, Rohit Lad and Manas Tawade.",
  alternates: { canonical: "/about/team" },
  openGraph: {
    url: "/about/team",
    title: "Our Team — Friendly Faces",
    description: "Eleven names, one team. A youth-led collective from Vartak Nagar, Thane West.",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "Friendly Faces — every face deserves a reason to smile." }],
  },
  twitter: { card: "summary_large_image", images: ["/og/home.jpg"] },
};

const accents = ["lime", "orange", "green"] as const;

const teamJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "Our Team — Friendly Faces",
  url: absoluteUrl("/about/team"),
  about: { "@id": `${absoluteUrl("/")}#organization` },
  mainEntity: {
    "@type": "Organization",
    "@id": `${absoluteUrl("/")}#organization`,
    name: ORG.name,
    member: TEAM_NAMES.map((name) => ({ "@type": "Person", name })),
  },
};

export default function TeamPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamJsonLd) }} />

      <section className="team-hero" aria-labelledby="team-title">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/about">About Us</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Our Team</span>
          </nav>

          <div className="team-hero__grid">
            <div>
              <p className="eyebrow">Our Team · Vartak Nagar, Thane</p>
              <h1 id="team-title" className="team-hero__title">
                <span>Eleven names.</span>
                <span>
                  <em className="serif">One team.</em>
                </span>
              </h1>
            </div>

            <div className="team-hero__side">
              <p>
                Friendly Faces is a youth-led collective from Thane. Rather than invent designations, paste in
                biographies or borrow stock portraits, we are publishing our roll call exactly as the team shared it:
                eleven names, in order.
              </p>
              <p>
                You will meet the same people at registration desks, kit-packing tables, stage wings, fort workshops and
                clean-up lines. That is the only hierarchy we know — whoever is free, picks up the next task.
              </p>
              <div className="team-hero__meta">
                <span>{TEAM_NAMES.length} members</span>
                <span>Youth-led since 2021</span>
                <span>Names in supplied order</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="team-principles" aria-label="How this roll call works">
        <div className="shell team-principles__inner">
          <div className="team-principles__item">
            <b aria-hidden="true">01</b>
            <p>
              <strong>No invented titles.</strong>
              Responsibilities are shared across the collective; we do not publish a hierarchy that does not exist.
            </p>
          </div>
          <div className="team-principles__item">
            <b aria-hidden="true">02</b>
            <p>
              <strong>No made-up bios.</strong>
              We would rather you meet us at a camp than read a paragraph we wrote about ourselves.
            </p>
          </div>
          <div className="team-principles__item">
            <b aria-hidden="true">03</b>
            <p>
              <strong>No stock faces.</strong>
              Every volunteer you see in our event photographs is a real person at a real Friendly Faces initiative.
            </p>
          </div>
        </div>
      </section>

      <section className="team-roll" aria-labelledby="roll-title">
        <div className="shell">
          <div className="team-roll__head">
            <div>
              <div className="section-index">
                <b>Roll call</b>
                <span>The team</span>
              </div>
              <h2 id="roll-title">
                The people who <em className="serif serif--orange">show up.</em>
              </h2>
            </div>
            <p className="team-roll__note">
              Eleven names. Listed exactly as supplied by the team — no alphabetical reshuffle, no invented roles.
            </p>
          </div>

          <div className="roll">
            <div className="roll__labels" aria-hidden="true">
              <span>No.</span>
              <span>Friendly Faces · Thane</span>
            </div>
            <ol data-anim="stagger">
              {TEAM_NAMES.map((name, i) => (
                <li
                  key={name}
                  className="roll__item"
                  data-accent={accents[i % accents.length]}
                  data-stagger-item
                >
                  <span className="roll__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="roll__name">{name}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="team-cta" aria-labelledby="team-cta-title">
        <div className="shell team-cta__inner">
          <div>
            <p className="eyebrow">Join the Movement</p>
            <h2 id="team-cta-title">
              Your name doesn&rsquo;t need to wait for <em className="serif">an invitation.</em>
            </h2>
          </div>
          <div className="team-cta__side">
            <p>
              You don&rsquo;t need a title to be useful here. Bring an hour, a skill, a resource or simply a friend who
              can donate blood — and we will find a real place for it.
            </p>
            <div className="team-cta__actions">
              <Link href="/get-involved" className="btn btn--lime">
                Get involved
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn btn--ghost-light">
                Talk to us
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
