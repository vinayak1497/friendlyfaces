import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { LogoFull } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon } from "@/components/ui/Icons";
import { ORG } from "@/data/org";

export default function Footer() {
  const year = 2026;
  return (
    <footer className="site-footer" aria-labelledby="footer-heading">
      <div className="shell">
        <div className="footer-cta" data-anim="fade">
          <div className="footer-cta__copy">
            <p className="eyebrow" id="footer-heading">Join the Movement</p>
            <h2>
              Have a reason to smile? <em className="serif serif--deep">Pass it on.</em>
            </h2>
            <p>
              Give an hour, share a skill, or simply tell someone about the next camp. Every contribution starts
              with a conversation.
            </p>
          </div>
          <div className="footer-cta__actions">
            <Link href="/get-involved" className="btn">
              Get involved
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/contact" className="footer-cta__round" aria-label="Start a conversation with Friendly Faces">
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="footer-brand__logo" aria-label="Friendly Faces — home">
              <LogoFull className="w-full h-auto" decorative />
            </Link>
            <p>
              A youth-led social organization from Vartak Nagar, Thane — turning everyday kindness into consistent
              community action since 2021.
            </p>
            <p style={{ marginTop: 12, fontWeight: 600 }}>{ORG.tagline}</p>
            <div className="footer-brand__socials">
              <a
                href={ORG.socials.instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Friendly Faces on Instagram (opens in a new tab)"
              >
                <InstagramIcon />
              </a>
              <a
                href={ORG.socials.facebook.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Friendly Faces on Facebook (opens in a new tab)"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          <nav className="footer-col" aria-label="Explore">
            <h3>Explore</h3>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/about/team">Our Team</Link></li>
              <li><Link href="/events">Explore Events</Link></li>
              <li><Link href="/achievements">Achievements</Link></li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Get involved">
            <h3>Get involved</h3>
            <ul>
              <li><Link href="/get-involved#volunteer">Volunteer</Link></li>
              <li><Link href="/get-involved#collaborate">Collaborate</Link></li>
              <li><Link href="/get-involved#initiative">Suggest an initiative</Link></li>
              <li><Link href="/get-involved#skills">Share skills or resources</Link></li>
              <li><Link href="/about#areas-of-focus">Areas of Focus</Link></li>
              <li><Link href="/privacy">Privacy</Link></li>
            </ul>
          </nav>

          <div className="footer-col">
            <h3>Reach us</h3>
            <address>
              {ORG.address.line1}
              <br />
              {ORG.address.line2}
            </address>
            <address>
              <a href={ORG.phone.href}>{ORG.phone.display}</a>
              <br />
              <a href={ORG.email.href}>{ORG.email.display}</a>
            </address>
            <ul>
              <li>
                <a href={ORG.socials.instagram.href} target="_blank" rel="noopener noreferrer">
                  Instagram <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={ORG.socials.facebook.href} target="_blank" rel="noopener noreferrer">
                  Facebook <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-giant" aria-hidden="true">
          <span>Friendly</span>
          <i />
          <span>Faces</span>
        </div>

        <div className="footer-bottom">
          <span>© {year} Friendly Faces. Made with care in Thane.</span>
          <div className="footer-bottom__links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/contact">Contact</Link>
            <a href="#top" className="footer-top-btn">
              Back to top
              <ArrowUp aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
