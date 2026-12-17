import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import "../pages.css";
import "./contact.css";

import CopyButton from "@/components/contact/CopyButton";
import { LogoMark } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon } from "@/components/ui/Icons";
import { ORG, SITE_URL, absoluteUrl, mailto } from "@/data/org";

export const metadata: Metadata = {
  title: "Contact — Write, Call or Find Us in Thane",
  description:
    "Reach Friendly Faces in Vartak Nagar, Thane West: email friendlyfaces1405@gmail.com, call 84529 84743, or connect on Instagram and Facebook. No contact forms, no middlemen — your message reaches a real person.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: "Contact — Friendly Faces",
    description: "Email, call or write to Friendly Faces in Vartak Nagar, Thane West, Maharashtra.",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "Friendly Faces — every face deserves a reason to smile." }],
  },
  twitter: { card: "summary_large_image", images: ["/og/home.jpg"] },
};

const STARTERS: { subject: string; title: string; body: string; note: string }[] = [
  {
    subject: "Volunteering with Friendly Faces",
    title: "I want to volunteer",
    body: "Hi Friendly Faces,\n\nI would like to volunteer. A little about me:\n\nName:\nWhere I am based:\nWhat I enjoy doing:\nDays or hours I am usually free:\n\nThank you!",
    note: "Tell us what you enjoy doing and when you are usually free.",
  },
  {
    subject: "Collaborating with Friendly Faces",
    title: "Let’s collaborate",
    body: "Hi Friendly Faces,\n\nWe would like to explore a collaboration.\n\nOrganisation / group:\nContact person:\nWhat we do:\nAn idea we have in mind:\n\nLooking forward to talking.",
    note: "Blood banks, clinics, schools, cultural groups and community institutions.",
  },
  {
    subject: "Initiative suggestion for Friendly Faces",
    title: "I have an initiative in mind",
    body: "Hi Friendly Faces,\n\nI would like to suggest an initiative.\n\nWhat I have noticed:\nWhere it is:\nWho it affects:\nHow I think we could help:\nMy name and phone number:\n\nThank you.",
    note: "Local knowledge is where most of our work begins.",
  },
  {
    subject: "Contributing resources to Friendly Faces",
    title: "I’d like to offer something in kind",
    body: "Hi Friendly Faces,\n\nI would like to contribute something in kind.\n\nWhat I can offer:\nQuantity / details:\nWhen it would be available:\nMy name and phone number:\n\nPlease let me know if it is useful and how to hand it over.",
    note: "Saplings, supplies, venue space, printing, transport or a professional service.",
  },
  {
    subject: "Recognition record — Friendly Faces",
    title: "Something to add or correct on the record",
    body: "Hi Friendly Faces,\n\nI am writing about an item on your Achievements page.\n\nWhich record:\nWhat needs adding or correcting:\nMy relationship to the initiative:\n\nThank you.",
    note: "We would rather update the archive than let it drift.",
  },
  {
    subject: "Hello Friendly Faces",
    title: "Something else entirely",
    body: "Hi Friendly Faces,\n\nI wanted to say hello / ask a question.\n\n",
    note: "Questions, press, speaking, or simply a note — this reaches the same inbox.",
  },
];

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${absoluteUrl("/contact")}#webpage`,
  name: "Contact — Friendly Faces",
  url: absoluteUrl("/contact"),
  description:
    "Contact details for Friendly Faces: email, phone, postal address and social profiles.",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  mainEntity: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: ORG.name,
    email: ORG.email.display,
    telephone: "+918452984743",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Vartak Nagar",
      addressLocality: "Thane West",
      addressRegion: "Maharashtra",
      postalCode: "400606",
      addressCountry: "IN",
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }} />

      {/* Hero */}
      <section className="contact-hero" aria-labelledby="contact-title">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </nav>

          <div className="contact-hero__grid">
            <div className="contact-hero__copy">
              <p className="eyebrow">Contact · Vartak Nagar, Thane</p>
              <h1 id="contact-title" className="contact-hero__title">
                Say hello. <em className="serif">We&rsquo;re listening.</em>
              </h1>
              <p className="contact-hero__lead">
                No ticket numbers, no call centre, no contact form that disappears into a database. Here are the three
                ways our team actually talks to people — email, phone, or a message on social media.
              </p>
              <div className="contact-hero__actions">
                <a href={mailto("Hello Friendly Faces")} className="btn">
                  <Mail aria-hidden="true" />
                  Write to us
                </a>
                <a href={ORG.phone.href} className="btn btn--ghost">
                  <Phone aria-hidden="true" />
                  Call {ORG.phone.display}
                </a>
              </div>
            </div>

            <div className="contact-postcard" aria-label="Friendly Faces contact card">
              <div className="contact-postcard__stamp" aria-hidden="true">
                <LogoMark className="contact-postcard__mark" decorative />
              </div>
              <p className="contact-postcard__kicker">Friendly Faces · Thane</p>
              <p className="contact-postcard__to">
                To: <span>Whoever is reading this</span>
              </p>
              <p className="contact-postcard__message">
                “Every face deserves a reason to smile — and every message deserves a real reply.”
              </p>
              <div className="contact-postcard__rule" aria-hidden="true" />
              <address className="contact-postcard__address">
                {ORG.address.line1}
                <br />
                {ORG.address.line2}
              </address>
              <span className="contact-postcard__pin" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* Direct channels */}
      <section className="contact-channels" aria-labelledby="channels-title">
        <div className="shell">
          <div className="contact-head">
            <div>
              <div className="section-index">
                <b>01</b>
                <span>Direct lines</span>
              </div>
              <h2 id="channels-title" className="display">
                Pick whichever feels <em className="serif serif--deep">easiest.</em>
              </h2>
            </div>
            <p>
              One inbox, one phone and two social accounts. Every link below opens your own email, phone or social app
              — nothing is sent through this website.
            </p>
          </div>

          <div className="contact-cards">
            <article className="contact-card contact-card--email">
              <div className="contact-card__top">
                <span className="contact-card__icon" aria-hidden="true">
                  <Mail />
                </span>
                <CopyButton value={ORG.email.display} label="Email address" className="copy-btn--on-field" />
              </div>
              <div>
                <p className="contact-card__label">Email us</p>
                <a href={mailto("Hello Friendly Faces")} className="contact-card__value contact-card__value--email">
                  {ORG.email.display}
                </a>
              </div>
              <p className="contact-card__note">
                The best route for volunteering, collaborations, initiative ideas and anything that needs a little
                detail. Attach a document or poster if it helps.
              </p>
              <a href={mailto("Hello Friendly Faces")} className="contact-card__go">
                Open a new email <ArrowUpRight aria-hidden="true" />
              </a>
            </article>

            <article className="contact-card contact-card--phone">
              <div className="contact-card__top">
                <span className="contact-card__icon" aria-hidden="true">
                  <Phone />
                </span>
                <CopyButton value={ORG.phone.display} label="Phone number" className="copy-btn--on-field" />
              </div>
              <div>
                <p className="contact-card__label">Call us</p>
                <a href={ORG.phone.href} className="contact-card__value">
                  {ORG.phone.display}
                </a>
              </div>
              <p className="contact-card__note">
                Prefer to talk it through? Call the number above and you will reach someone on the team. If nobody picks
                up, we are probably mid-camp — try again or send a message.
              </p>
              <a href={ORG.phone.href} className="contact-card__go">
                Start a call <ArrowUpRight aria-hidden="true" />
              </a>
            </article>

            <article className="contact-card contact-card--address">
              <div className="contact-card__top">
                <span className="contact-card__icon" aria-hidden="true">
                  <MapPin />
                </span>
              </div>
              <div>
                <p className="contact-card__label">Where we are</p>
                <address className="contact-card__value contact-card__value--address">{ORG.address.full}</address>
              </div>
              <p className="contact-card__note">
                We are a volunteer-run team based in Thane, not a walk-in office with fixed hours. If you would like to
                visit or drop something off, please call or email first so someone can meet you.
              </p>
            </article>

            <article className="contact-card contact-card--social">
              <div className="contact-card__top">
                <span className="contact-card__icon" aria-hidden="true">
                  <InstagramIcon />
                </span>
              </div>
              <div>
                <p className="contact-card__label">Follow along</p>
                <p className="contact-card__value contact-card__value--social">See what we&rsquo;re doing next.</p>
              </div>
              <div className="contact-card__socials">
                <a href={ORG.socials.instagram.href} target="_blank" rel="noopener noreferrer">
                  <span className="contact-card__social-icon">
                    <InstagramIcon />
                  </span>
                  <span>
                    <strong>Instagram</strong>
                    <small>{ORG.socials.instagram.handle}</small>
                  </span>
                  <span className="contact-card__social-arrow">
                    <ArrowUpRight aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                </a>
                <a href={ORG.socials.facebook.href} target="_blank" rel="noopener noreferrer">
                  <span className="contact-card__social-icon">
                    <FacebookIcon />
                  </span>
                  <span>
                    <strong>Facebook</strong>
                    <small>Friendly Faces</small>
                  </span>
                  <span className="contact-card__social-arrow">
                    <ArrowUpRight aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Conversation starters */}
      <section className="contact-starters" aria-labelledby="starters-title">
        <div className="shell">
          <div className="contact-head contact-head--dark">
            <div>
              <div className="section-index">
                <b>02</b>
                <span>Conversation starters</span>
              </div>
              <h2 id="starters-title" className="display">
                Not sure how to <em className="serif serif--lime">begin?</em>
              </h2>
            </div>
            <p>
              Pick the line closest to why you are writing. Each one opens your email app with the subject and a short
              prompt already filled in — edit it, delete it, make it yours.
            </p>
          </div>

          <ol className="starters">
            {STARTERS.map((starter, i) => (
              <li className="starter" key={starter.subject}>
                <div className="starter__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="starter__main">
                  <h3>{starter.title}</h3>
                  <p>{starter.note}</p>
                </div>
                <a
                  className="starter__link"
                  href={mailto(starter.subject, starter.body)}
                  aria-label={`Draft an email: ${starter.title}`}
                >
                  <span>Draft this email</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Good to know */}
      <section className="contact-know" aria-labelledby="know-title">
        <div className="shell contact-know__grid">
          <div className="contact-know__intro">
            <div className="section-index">
              <b>03</b>
              <span>Good to know</span>
            </div>
            <h2 id="know-title" className="display">
              Before you <em className="serif serif--orange">hit send.</em>
            </h2>
            <p>
              A few honest things about how we work, so you know what to expect when you write or call.
            </p>
          </div>

          <dl className="know-list">
            <div>
              <dt>Who reads the messages?</dt>
              <dd>
                A member of the Friendly Faces team. We are volunteer-run, so replies can take a few days — especially
                around a camp or event week.
              </dd>
            </div>
            <div>
              <dt>Do you accept donations online?</dt>
              <dd>
                No. This website has no payment form, no checkout and no bank details. We welcome in-kind help such as
                supplies, space or skills — see{" "}
                <Link href="/get-involved#resources">Contribute resources</Link>.
              </dd>
            </div>
            <div>
              <dt>Can you organise an event in my area?</dt>
              <dd>
                We are based in Thane and have worked in Chiplun, Khed and Raigad with partners. Tell us where you are
                and what you have in mind; we will be honest about what is possible.
              </dd>
            </div>
            <div>
              <dt>How can I support without writing a cheque?</dt>
              <dd>
                Give a few hours at a camp, offer a skill behind the scenes, or simply share the next blood donation
                camp with someone who can donate.{" "}
                <Link href="/get-involved">Six ways to get involved</Link> lists them all.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Closing strip */}
      <section className="contact-close" aria-label="Explore more">
        <div className="shell contact-close__inner">
          <p>
            New here? Start with <Link href="/about">our story</Link> or browse{" "}
            <Link href="/events">the event archive</Link>.
          </p>
          <Link href="/get-involved" className="arrow-link">
            Get involved
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
