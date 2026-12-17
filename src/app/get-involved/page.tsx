import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import "../pages.css";
import "./involved.css";

import { FacebookIcon, InstagramIcon } from "@/components/ui/Icons";
import { GIVE_WAYS } from "@/data/content";
import { ORG, SITE_URL, absoluteUrl, mailto } from "@/data/org";

export const metadata: Metadata = {
  title: "Get Involved — Volunteer, Collaborate, Share Skills or Resources",
  description:
    "Six real ways to get involved with Friendly Faces in Thane: volunteer at camps, collaborate as an organisation, suggest an initiative, share skills or resources, or spread awareness. No payment forms, no financial donations online.",
  alternates: { canonical: "/get-involved" },
  openGraph: {
    url: "/get-involved",
    title: "Get Involved — Friendly Faces",
    description:
      "Give an hour, share a skill, or simply tell someone about the next camp. Every path starts a real conversation.",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "Friendly Faces — every face deserves a reason to smile." }],
  },
  twitter: { card: "summary_large_image", images: ["/og/home.jpg"] },
};

type IconName = "instagram" | "facebook";
type WayAction = { href: string; label: string; external?: boolean; icon?: IconName; internal?: boolean };
type Way = {
  id: string;
  num: string;
  label: string;
  title: string;
  tagline: string;
  lead: string;
  extra: string;
  fits: string[];
  theme: "offwhite" | "paper" | "ink" | "white" | "lime";
  action: WayAction;
  secondary: WayAction;
};

function giveBody(action: string) {
  return GIVE_WAYS.find((way) => way.action === action)?.body ?? "";
}

const WAYS: Way[] = [
  {
    id: "volunteer",
    num: "01",
    label: "Give time",
    title: "Volunteer",
    tagline: "Show up for a few hours. We will find a real place for them.",
    lead: giveBody("volunteer"),
    extra:
      "Most of our work happens on weekends, and every camp needs more hands than it needs experts. If it is your first time, tell us what you enjoy doing — you will be paired with someone who has done it before.",
    fits: [
      "Registration desks and donor guidance at blood donation camps",
      "Packing and loading relief kits, or sorting supplies",
      "Clean-up drives, plantation days and event-day coordination",
    ],
    theme: "offwhite",
    action: {
      href: mailto(
        "Volunteering with Friendly Faces",
        "Hi Friendly Faces,\n\nI would like to volunteer. A little about me:\n\nName:\nWhere in Thane / Mumbai I am based:\nWhat I enjoy doing:\nDays or hours I am usually free:\n\nThank you!",
      ),
      label: "Email us to volunteer",
    },
    secondary: { href: ORG.phone.href, label: `Or call ${ORG.phone.display}` },
  },
  {
    id: "collaborate",
    num: "02",
    label: "Work together",
    title: "Collaborate",
    tagline: "Small teams do bigger things when institutions open doors.",
    lead: giveBody("collaborate"),
    extra:
      "Our event records name partners such as Kai. Wamanrao Oka Raktapedhi, Shri Sainath Seva Samiti, Isha Nethralaya and Gadkilla Pratishthan, along with venues and community groups across Thane. If your organisation shares a similar instinct, let’s talk about what a joint initiative could look like.",
    fits: [
      "Blood banks, hospitals, diagnostic labs and eye-care teams",
      "Schools, colleges, cultural groups and performers",
      "Community institutions, local organisations and socially minded businesses",
    ],
    theme: "paper",
    action: {
      href: mailto(
        "Collaborating with Friendly Faces",
        "Hi Friendly Faces,\n\nWe would like to explore a collaboration.\n\nOrganisation / group:\nContact person:\nWhat we do:\nAn idea we have in mind:\n\nLooking forward to talking.",
      ),
      label: "Propose a collaboration",
    },
    secondary: { href: "/achievements", label: "See who we have worked with", internal: true },
  },
  {
    id: "initiative",
    num: "03",
    label: "Bring us a need",
    title: "Suggest an initiative",
    tagline: "Our best work usually starts with local knowledge, not a grand plan.",
    lead: giveBody("initiative"),
    extra:
      "You do not need a full project plan. Tell us what you have noticed, where it is, and who it affects. If it fits our areas of focus and we can genuinely help, we will work out the next step together — and tell you honestly if we cannot.",
    fits: [
      "A garden, ground or street corner that needs care",
      "A family, group or neighbourhood that needs supplies or support",
      "A folk artist, performer or tradition that deserves a stage",
    ],
    theme: "ink",
    action: {
      href: mailto(
        "Initiative suggestion for Friendly Faces",
        "Hi Friendly Faces,\n\nI would like to suggest an initiative.\n\nWhat I have noticed:\nWhere it is:\nWho it affects:\nHow I think we could help:\nMy name and phone number:\n\nThank you.",
      ),
      label: "Send an initiative idea",
    },
    secondary: { href: "/about#areas-of-focus", label: "See our six areas of focus", internal: true },
  },
  {
    id: "skills",
    num: "04",
    label: "Lend a skill",
    title: "Share your skills",
    tagline: "Whatever you are good at, a volunteer-run team can probably use it.",
    lead: giveBody("skills"),
    extra:
      "Some of the most useful help we receive never appears in a group photograph: a poster designed the night before a camp, a set of accounts checked, a script translated, a sound system borrowed and returned. If you would rather contribute behind the scenes, this is your door.",
    fits: [
      "Design, photography, video and social media",
      "Event planning, accounting, translation and writing",
      "Performance, music, stagecraft and technical production",
    ],
    theme: "white",
    action: {
      href: mailto(
        "Sharing skills with Friendly Faces",
        "Hi Friendly Faces,\n\nI would like to offer a skill.\n\nWhat I am good at:\nExamples of my work (optional):\nHow much time I can give:\nBest way to reach me:\n\nThank you!",
      ),
      label: "Offer a skill",
    },
    secondary: { href: "/events", label: "See the kind of work we do", internal: true },
  },
  {
    id: "resources",
    num: "05",
    label: "Share in kind",
    title: "Contribute resources",
    tagline: "Saplings, supplies, space, transport — in-kind help stretches every rupee.",
    lead: giveBody("resources"),
    extra:
      "We do not collect money through this website, and there is no checkout or donation button anywhere on it. If you would like to contribute something in kind, write to us first so we can confirm whether it is needed and arrange a safe handover.",
    fits: [
      "Saplings, relief supplies, blankets and hygiene materials",
      "Venue space, printing, refreshments or transport",
      "Professional services offered free of charge",
    ],
    theme: "lime",
    action: {
      href: mailto(
        "Contributing resources to Friendly Faces",
        "Hi Friendly Faces,\n\nI would like to contribute something in kind.\n\nWhat I can offer:\nQuantity / details:\nWhen it would be available:\nMy name and phone number:\n\nPlease let me know if it is useful and how to hand it over.",
      ),
      label: "Offer a resource in kind",
    },
    secondary: { href: ORG.email.href, label: ORG.email.display },
  },
  {
    id: "awareness",
    num: "06",
    label: "Pass it on",
    title: "Spread awareness",
    tagline: "Sometimes the most useful thing you can do is tell the right person.",
    lead: giveBody("awareness"),
    extra:
      "You do not need to run a camp to be part of one. Forwarding a blood donation camp to someone who has been meaning to donate, or bringing a friend to a Dashavatar performance, is real participation. Follow us to hear about the next one first.",
    fits: [
      "Share a camp with someone who can donate blood",
      "Lend your voice to a peaceful civic campaign",
      "Tell a neighbour, friend or colleague what we are doing next",
    ],
    theme: "paper",
    action: {
      href: ORG.socials.instagram.href,
      label: "Follow on Instagram",
      external: true,
      icon: "instagram",
    },
    secondary: {
      href: ORG.socials.facebook.href,
      label: "Follow on Facebook",
      external: true,
      icon: "facebook",
    },
  },
];

const involvedJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${absoluteUrl("/get-involved")}#webpage`,
  name: "Get Involved — Friendly Faces",
  url: absoluteUrl("/get-involved"),
  description:
    "Six ways to get involved with Friendly Faces: volunteer, collaborate, suggest an initiative, share skills or resources, spread awareness.",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
};

function ActionIcon({ icon }: { icon?: IconName }) {
  if (icon === "instagram") return <InstagramIcon />;
  if (icon === "facebook") return <FacebookIcon />;
  return null;
}

export default function GetInvolvedPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(involvedJsonLd) }} />

      <section className="involved-hero theme-green" aria-labelledby="involved-title">
        <div className="shell">
          <nav className="crumbs crumbs--on-green" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Get Involved</span>
          </nav>

          <div className="involved-hero__grid">
            <div>
              <p className="eyebrow">Get Involved · Thane</p>
              <h1 id="involved-title" className="involved-hero__title">
                Come as you are. <em className="serif">Give what you can.</em>
              </h1>
              <p className="involved-hero__lead">
                Friendly Faces is powered by people who give a little time, skill or reach — not by a big budget. Here
                are six real ways to start. Every one opens a conversation with a real person, not a checkout.
              </p>
              <div className="involved-hero__actions">
                <a href="#ways" className="btn">
                  Find your way to help
                  <ArrowDown aria-hidden="true" />
                </a>
                <Link href="/contact" className="btn btn--ghost">
                  Talk to us first
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>

            <nav className="involved-index" aria-label="Six ways to get involved">
              <p className="involved-index__label">Six ways in</p>
              <ol>
                {WAYS.map((way) => (
                  <li key={way.id}>
                    <a href={`#${way.id}`}>
                      <span>{way.num}</span>
                      <strong>{way.title}</strong>
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <aside className="involved-note" aria-label="Important note about donations">
        <div className="shell involved-note__inner">
          <p className="involved-note__title">
            <span aria-hidden="true">!</span>
            No payment forms. No financial donations through this website.
          </p>
          <p className="involved-note__copy">
            We do not have a donate button, a checkout or a bank account listed on this site. If anyone claims to collect
            money online on our behalf, please check with us first. In-kind help is welcome — see{" "}
            <a href="#resources">Contribute resources</a>.
          </p>
        </div>
      </aside>

      <div id="ways" className="ways">
        {WAYS.map((way) => (
          <section key={way.id} id={way.id} className="way" data-theme={way.theme} aria-labelledby={`way-${way.id}`}>
            <div className="shell way__grid">
              <div className="way__intro">
                <div className="way__step">
                  <span className="way__num">{way.num}</span>
                  <span>{way.label}</span>
                </div>
                <h2 id={`way-${way.id}`} className="way__title">
                  {way.title}
                </h2>
                <p className="way__tagline">{way.tagline}</p>
              </div>

              <div className="way__content">
                <p className="way__lead">{way.lead}</p>
                <p className="way__extra">{way.extra}</p>

                <div className="way__fits">
                  <p className="way__fits-label">What this can look like</p>
                  <ul>
                    {way.fits.map((fit) => (
                      <li key={fit}>{fit}</li>
                    ))}
                  </ul>
                </div>

                <div className="way__actions">
                  {way.action.external ? (
                    <a href={way.action.href} target="_blank" rel="noopener noreferrer" className="btn">
                      <span className="way__btn-icon">
                        <ActionIcon icon={way.action.icon} />
                      </span>
                      {way.action.label}
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <a href={way.action.href} className="btn">
                      {way.action.label}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  )}

                  {way.secondary.internal ? (
                    <Link href={way.secondary.href} className="btn btn--ghost">
                      {way.secondary.label}
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  ) : way.secondary.external ? (
                    <>
                      <a
                        href={way.secondary.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--ghost"
                      >
                        <span className="way__btn-icon">
                          <ActionIcon icon={way.secondary.icon} />
                        </span>
                        {way.secondary.label}
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                      <a
                        href={ORG.socials.instagram.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="way__social-text"
                      >
                        {ORG.socials.instagram.handle}
                        <span className="sr-only"> on Instagram (opens in a new tab)</span>
                      </a>
                    </>
                  ) : (
                    <a href={way.secondary.href} className="way__secondary-text">
                      {way.secondary.label}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="involved-contact" aria-labelledby="involved-contact-title">
        <div className="shell">
          <div className="involved-contact__head">
            <div>
              <p className="eyebrow">Reach a real person</p>
              <h2 id="involved-contact-title">
                One conversation is enough <em className="serif serif--lime">to begin.</em>
              </h2>
            </div>
            <p>
              We are a volunteer-run team, so replies can take a few days — but every message reaches a person, not an
              autoresponder.
            </p>
          </div>

          <div className="involved-contact__grid">
            <a href={mailto("Getting involved with Friendly Faces")} className="involved-contact__card">
              <span className="involved-contact__label">Email</span>
              <strong>{ORG.email.display}</strong>
              <span className="involved-contact__go">
                Write to us <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
            <a href={ORG.phone.href} className="involved-contact__card">
              <span className="involved-contact__label">Phone</span>
              <strong>{ORG.phone.display}</strong>
              <span className="involved-contact__go">
                Call us <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
            <div className="involved-contact__card involved-contact__card--static">
              <span className="involved-contact__label">Based in</span>
              <strong>{ORG.address.full}</strong>
              <Link href="/contact" className="involved-contact__go">
                Contact page <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
