import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import "../pages.css";
import "./privacy.css";

import { ORG, mailto } from "@/data/org";

export const metadata: Metadata = {
  title: "Privacy — Plain Language, No Fine Print",
  description:
    "How Friendly Faces handles privacy on this website: no accounts, no contact forms, no checkout, no analytics or advertising cookies. What we receive when you email, call or message us, and how to ask for changes.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
  openGraph: {
    url: "/privacy",
    title: "Privacy — Friendly Faces",
    description: "No accounts, no forms, no analytics cookies. A plain-language privacy note from Friendly Faces, Thane.",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "Friendly Faces — every face deserves a reason to smile." }],
  },
};

const LAST_UPDATED = "16 December 2026";
const LAST_UPDATED_ISO = "2026-12-16";

const TOC = [
  { id: "overview", label: "Overview" },
  { id: "what-we-do-not-collect", label: "What this site doesn’t collect" },
  { id: "on-your-device", label: "Stored on your device" },
  { id: "hosting-logs", label: "Hosting & server logs" },
  { id: "when-you-contact-us", label: "When you email, call or message" },
  { id: "photos", label: "Photographs from our events" },
  { id: "external-links", label: "Instagram, Facebook & other links" },
  { id: "children", label: "Children’s privacy" },
  { id: "your-choices", label: "Your choices & requests" },
  { id: "changes", label: "Changes to this note" },
  { id: "contact", label: "Contact us" },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="legal-hero" aria-labelledby="privacy-title">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Privacy</span>
          </nav>

          <div className="legal-hero__grid">
            <div>
              <p className="eyebrow">Privacy · Plain language</p>
              <h1 id="privacy-title" className="legal-hero__title">
                Your privacy, <em className="serif">without the fine print.</em>
              </h1>
            </div>
            <div className="legal-hero__side">
              <p>
                Friendly Faces is a volunteer-run, youth-led organization, not a data business. This website has no
                login, no contact form, no newsletter box and no checkout — so there is very little for us to collect,
                and we collect none of it silently.
              </p>
              <p className="legal-hero__updated">
                Last updated: <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED}</time>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="legal-glance" aria-label="Privacy at a glance">
        <div className="shell legal-glance__grid">
          <div>
            <span>01</span>
            <strong>No accounts, forms or payments</strong>
            <p>Nothing on this site asks you to sign up, submit personal details or pay.</p>
          </div>
          <div>
            <span>02</span>
            <strong>No analytics or ad trackers</strong>
            <p>We do not run Google Analytics, advertising pixels or cross-site tracking scripts.</p>
          </div>
          <div>
            <span>03</span>
            <strong>One session key, nothing else</strong>
            <p>A single browser <code>sessionStorage</code> flag remembers that you have seen our logo intro.</p>
          </div>
        </div>
      </section>

      <div className="shell legal-layout">
        <aside className="legal-toc" aria-label="On this page">
          <p className="legal-toc__label">On this page</p>
          <nav aria-label="Privacy sections">
            <ol>
              {TOC.map((item, i) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="legal-toc__card">
            <p>Questions about this note?</p>
            <a href={mailto("Privacy question — Friendly Faces")}>
              Email us
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </aside>

        <article className="legal-body">
          <section id="overview" aria-labelledby="overview-title">
            <h2 id="overview-title">
              <span>01</span> Overview
            </h2>
            <p>
              This note explains how Friendly Faces (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles information in
              connection with this website and the messages you choose to send us. It applies to this website and to
              email, phone and social-media conversations that begin here.
            </p>
            <p>
              In short: we only receive personal information when you decide to contact us directly, we use it to reply
              and to organise our activities, and we do not sell or rent it to anyone.
            </p>
          </section>

          <section id="what-we-do-not-collect" aria-labelledby="collect-title">
            <h2 id="collect-title">
              <span>02</span> What this site doesn’t collect
            </h2>
            <p>This website does not have any of the following, and therefore does not collect the information they would require:</p>
            <ul>
              <li>User accounts, logins or membership profiles.</li>
              <li>Contact, enquiry, newsletter or registration forms.</li>
              <li>Online payment, donation or checkout facilities.</li>
              <li>Comment sections, uploads or community forums.</li>
              <li>Analytics tools, advertising pixels, heatmaps or cross-site tracking.</li>
              <li>Advertising or marketing cookies set by us.</li>
            </ul>
            <p>
              We also do not ask for and do not want sensitive information — such as medical records, government ID
              numbers or financial details — through this website.
            </p>
          </section>

          <section id="on-your-device" aria-labelledby="device-title">
            <h2 id="device-title">
              <span>03</span> Stored on your device
            </h2>
            <p>
              There is one thing this site saves in your browser: a <code>sessionStorage</code> entry named{" "}
              <code>ff-intro-seen</code>. It remembers that the animated logo introduction has already played so that it
              does not replay every time you return to the home page during the same browser session. It contains no
              personal information, is not sent to our servers, and is cleared when you close the tab or browser. You
              can also bypass the intro at any time with the skip button or the Escape key.
            </p>
            <p>
              We do not set first-party cookies for tracking or advertising. If we ever add a feature that changes this,
              we will update this note before doing so.
            </p>
          </section>

          <section id="hosting-logs" aria-labelledby="logs-title">
            <h2 id="logs-title">
              <span>04</span> Hosting &amp; server logs
            </h2>
            <p>
              Like almost any website, this site is delivered through a hosting provider. The provider may automatically
              process standard technical information — such as your IP address, browser type, device type, requested
              page, referring page and timestamps — in routine server logs to deliver the site, keep it secure and
              prevent abuse. We do not use these logs to identify individual visitors or to build profiles, and we do
              not combine them with any other data.
            </p>
            <p>
              Fonts and images are served from this website itself; we do not load third-party font or analytics
              scripts on these pages.
            </p>
          </section>

          <section id="when-you-contact-us" aria-labelledby="contact-data-title">
            <h2 id="contact-data-title">
              <span>05</span> When you email, call or message
            </h2>
            <p>
              If you email us, call us or send a message through Instagram or Facebook, we receive what you choose to
              share — typically your name, contact details and the content of your message. We use it only to:
            </p>
            <ul>
              <li>reply to your question or enquiry;</li>
              <li>arrange volunteering, collaborations, in-kind contributions or event participation;</li>
              <li>keep a record of our activities and recognition where relevant; and</li>
              <li>meet any legal or accounting obligation that applies to us.</li>
            </ul>
            <p>
              We do not sell, rent or trade your details. Our email and social-media accounts are provided by third
              parties (for example, Google and Meta), whose own privacy terms apply to data they process. Messages are
              kept only as long as needed for the conversation or the activity concerned, unless we are required to keep
              them longer.
            </p>
          </section>

          <section id="photos" aria-labelledby="photos-title">
            <h2 id="photos-title">
              <span>06</span> Photographs from our events
            </h2>
            <p>
              We publish photographs taken at Friendly Faces initiatives to document our work and recognise the people
              who took part. These are real photographs from our events; we do not use stock imagery or AI-generated
              people.
            </p>
            <p>
              If you appear in a photograph on this site and would like it removed, replaced or captioned differently,
              write to us at <a href={ORG.email.href}>{ORG.email.display}</a> with the page address and a short description
              of the image. We will review your request promptly and remove the image while we do. For photographs
              involving children, we ask parents or guardians to contact us in the same way.
            </p>
          </section>

          <section id="external-links" aria-labelledby="external-title">
            <h2 id="external-title">
              <span>07</span> Instagram, Facebook &amp; other links
            </h2>
            <p>
              This site links to our Instagram and Facebook profiles and to email and phone apps. Those services are
              operated by other companies and are governed by their own privacy policies. Once you leave this website,
              what those platforms collect is outside our control. We do not embed social-media feeds, pixels or
              tracking widgets on these pages.
            </p>
          </section>

          <section id="children" aria-labelledby="children-title">
            <h2 id="children-title">
              <span>08</span> Children’s privacy
            </h2>
            <p>
              This website is a general information site and is not directed at children under 13. We do not knowingly
              collect personal information from children through this website because we do not collect personal
              information through the website at all. If a parent or guardian believes that a child’s information or
              photograph has reached us or appears here without appropriate permission, please contact us and we will
              act on it.
            </p>
          </section>

          <section id="your-choices" aria-labelledby="choices-title">
            <h2 id="choices-title">
              <span>09</span> Your choices &amp; requests
            </h2>
            <p>
              You can ask us what personal information we hold about you from our correspondence, ask us to correct it,
              or ask us to delete it. Email <a href={ORG.email.href}>{ORG.email.display}</a> with your request and enough
              detail for us to locate the relevant messages. We may need to verify your identity before acting, and we
              may not be able to delete information we are required to keep by law.
            </p>
            <p>
              You can clear the intro flag at any time by closing your browser tab, clearing site data, or visiting the
              home page with <code>?intro=0</code>.
            </p>
          </section>

          <section id="changes" aria-labelledby="changes-title">
            <h2 id="changes-title">
              <span>10</span> Changes to this note
            </h2>
            <p>
              If our website or practices change — for example, if we add a feature that processes information — we will
              update this page and change the &ldquo;last updated&rdquo; date above before the change takes effect. We
              encourage you to re-read this page occasionally.
            </p>
          </section>

          <section id="contact" aria-labelledby="privacy-contact-title">
            <h2 id="privacy-contact-title">
              <span>11</span> Contact us
            </h2>
            <p>For any question, request or concern about privacy, reach us directly:</p>
            <div className="legal-contact-card">
              <p className="legal-contact-card__name">Friendly Faces</p>
              <address>{ORG.address.full}</address>
              <div className="legal-contact-card__links">
                <a href={mailto("Privacy question — Friendly Faces")}>
                  <Mail aria-hidden="true" />
                  {ORG.email.display}
                </a>
                <a href={ORG.phone.href}>
                  <Phone aria-hidden="true" />
                  {ORG.phone.display}
                </a>
              </div>
            </div>
          </section>
        </article>
      </div>
    </>
  );
}
