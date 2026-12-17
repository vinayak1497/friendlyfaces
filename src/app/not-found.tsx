import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import "./notfound.css";

import { LogoFull, LogoMark } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

const PLACES = [
  { href: "/", label: "Home", note: "Start with the reasons we smile." },
  { href: "/events", label: "Explore Events", note: "Fifteen documented initiatives, 2021–2026." },
  { href: "/achievements", label: "Achievements", note: "Certificates, letters and press on the record." },
  { href: "/get-involved", label: "Get Involved", note: "Six real ways to lend a hand." },
  { href: "/contact", label: "Contact", note: "Email, call or find us in Thane." },
];

export default function NotFound() {
  return (
    <section className="notfound theme-ink" aria-labelledby="notfound-title">
      <div className="shell">
        <div className="notfound__grid">
          <div className="notfound__copy">
            <p className="eyebrow">Error 404 · Page not found</p>

            <p className="notfound__code" aria-hidden="true">
              <span>4</span>
              <span className="notfound__zero">
                <LogoMark decorative />
              </span>
              <span>4</span>
            </p>

            <h1 id="notfound-title" className="notfound__title">
              This page took a wrong turn <em className="serif serif--lime">at Vartak Nagar.</em>
            </h1>
            <p className="notfound__lead">
              The address may be mistyped, or the page may have moved since it was last shared. Nobody is lost for
              long — pick a direction below and we&rsquo;ll get you back to the work.
            </p>
            <div className="notfound__actions">
              <Link href="/" className="btn btn--lime">
                <ArrowLeft aria-hidden="true" />
                Back to home
              </Link>
              <Link href="/events" className="btn btn--ghost-light">
                Explore events
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="notfound__aside" aria-label="Helpful links">
            <figure className="notfound__card">
              <LogoFull className="notfound__logo" decorative />
              <figcaption>
                <span>Still smiling.</span>
                <small>Friendly Faces · Thane</small>
              </figcaption>
            </figure>

            <nav className="notfound__places" aria-label="Try one of these pages">
              <p className="notfound__places-label">Or head somewhere useful</p>
              <ul>
                {PLACES.map((place, i) => (
                  <li key={place.href}>
                    <Link href={place.href}>
                      <span className="notfound__num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="notfound__place">
                        <strong>{place.label}</strong>
                        <small>{place.note}</small>
                      </span>
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </div>
    </section>
  );
}
