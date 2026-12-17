import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./achievements.css";

import AchievementsGallery from "@/components/achievements/AchievementsGallery";
import { ACHIEVEMENTS, MOMENTS } from "@/data/achievements";
import { ORG, mailto } from "@/data/org";

export const metadata: Metadata = {
  title: "Achievements & Recognition — Letters, Certificates and Press",
  description:
    "The recognition record of Friendly Faces, shown as it is: a 2026 blood donation certificate from Wamanrao Oka Raktapedhi, a 2023 felicitation from Shri Sainath Seva Samiti, a 2022 Thane Vaibhav clipping and a 2021 thank-you letter.",
  alternates: { canonical: "/achievements" },
  openGraph: {
    url: "/achievements",
    title: "Achievements & Recognition — Friendly Faces",
    description:
      "Letters, certificates, a newspaper clipping and two moments of gratitude — kept on the record, with private details redacted.",
    images: [{ url: "/og/achievements.jpg", width: 1200, height: 630, alt: "Recognition records of Friendly Faces." }],
  },
  twitter: { card: "summary_large_image", images: ["/og/achievements.jpg"] },
};

const heroDocs = [
  { slug: "wamanrao-thank-you-letter-2021", alt: "" },
  { slug: "thane-vaibhav-2022", alt: "" },
  { slug: "wamanrao-certificate-2026", alt: "" },
]
  .map((d) => ({ ...d, doc: ACHIEVEMENTS.find((a) => a.slug === d.slug) }))
  .filter((d): d is { slug: string; alt: string; doc: NonNullable<typeof d.doc> } => Boolean(d.doc));

export default function AchievementsPage() {
  return (
    <>
      <section className="ach-hero" aria-labelledby="ach-title">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Achievements</span>
          </nav>

          <div className="ach-hero__grid">
            <div className="ach-hero__copy">
              <p className="eyebrow">Recognition · 2021—2026</p>
              <h1 id="ach-title" className="ach-hero__title">
                When someone <em className="serif serif--deep">writes it down.</em>
              </h1>
              <p className="ach-hero__lead">
                We don&rsquo;t chase certificates. But when a blood bank, a newspaper or a 35-year-old community
                institution takes the time to put its appreciation on paper, we keep the record — unedited, with private
                details redacted.
              </p>
              <div className="ach-hero__meta">
                <span>
                  <strong>{ACHIEVEMENTS.length}</strong> verified documents
                </span>
                <span>
                  <strong>{MOMENTS.length}</strong> moments of gratitude
                </span>
                <span>
                  <strong>{ACHIEVEMENTS.length + MOMENTS.length}</strong> items in the viewer
                </span>
              </div>
            </div>

            <div className="ach-hero__collage" aria-hidden="true">
              {heroDocs.map((item, i) => (
                <figure key={item.slug} className={`ach-hero__paper ach-hero__paper--${i + 1}`}>
                  <Image
                    src={item.doc.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 900px) 34vw, 22vw"
                    style={{ objectFit: "cover" }}
                  />
                </figure>
              ))}
              <span className="ach-hero__badge">
                Shown as it is
                <i />
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="ach-policy" aria-label="How we present recognition">
        <div className="shell ach-policy__grid">
          <div>
            <span>01</span>
            <h2>Shown as it is</h2>
            <p>Full documents, front and centre. Nothing is cropped to change meaning and nothing is mocked up.</p>
          </div>
          <div>
            <span>02</span>
            <h2>Private details stay private</h2>
            <p>
              Personal mobile numbers on letters have been masked. The signatory&rsquo;s name and designation remain
              where they are part of the citation.
            </p>
          </div>
          <div>
            <span>03</span>
            <h2>No borrowed credit</h2>
            <p>
              Where an event belonged to a wider campaign or a partner institution, we say so plainly — in the caption and
              beside the number.
            </p>
          </div>
        </div>
      </section>

      <AchievementsGallery />

      <section className="ach-note" aria-labelledby="ach-note-title">
        <div className="shell ach-note__grid">
          <div>
            <div className="section-index">
              <b>03</b>
              <span>Why keep the record?</span>
            </div>
            <h2 id="ach-note-title" className="ach-note__title">
              Recognition is a by-product. <em className="serif serif--orange">The work is the point.</em>
            </h2>
          </div>
          <div className="ach-note__body">
            <p>
              These documents belong as much to the volunteers, donors, performers and partners who made each initiative
              possible as they do to Friendly Faces. We publish them for one practical reason: so anyone — a parent, a
              partner, a future volunteer — can see who we worked with and what was actually recorded.
            </p>
            <p>
              If you spot something that needs correcting, or you hold a record from a Friendly Faces initiative that
              belongs here, please tell us. We would rather update the archive than let it drift.
            </p>
            <div className="ach-note__actions">
              <Link href="/events" className="btn">
                See the work behind it
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <a href={mailto("Recognition record — Friendly Faces")} className="btn btn--ghost">
                Email the team
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <p className="ach-note__contact">
              Or call <a href={ORG.phone.href}>{ORG.phone.display}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
