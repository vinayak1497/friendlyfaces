import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "./chrome.css";

import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import MotionController from "@/components/motion/MotionController";
import PageTransition from "@/components/motion/PageTransition";
import LogoIntro from "@/components/motion/LogoIntro";
import { ORG, SITE_URL, absoluteUrl } from "@/data/org";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif-accent",
  display: "swap",
});

const defaultTitle = "Friendly Faces — Every face deserves a reason to smile.";
const defaultDescription =
  "Friendly Faces is a youth-led social organization in Vartak Nagar, Thane West, turning everyday kindness into consistent community action through health camps, environment drives, relief work and cultural programmes.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: "%s | Friendly Faces",
  },
  description: defaultDescription,
  applicationName: "Friendly Faces",
  authors: [{ name: "Friendly Faces" }],
  creator: "Friendly Faces",
  publisher: "Friendly Faces",
  keywords: [
    "Friendly Faces",
    "Friendly Faces Thane",
    "youth-led social organization Thane",
    "blood donation camp Thane",
    "Thane NGO",
    "Vartak Nagar",
    "community service Maharashtra",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Friendly Faces",
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/og/home.jpg",
        width: 1200,
        height: 630,
        alt: "Friendly Faces — Every face deserves a reason to smile.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/og/home.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "community",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5ed72d",
  colorScheme: "light",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: ORG.name,
      alternateName: "Friendly Faces Thane",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/assets/logo/friendly-faces-logo.svg"),
        width: 500,
        height: 500,
      },
      image: absoluteUrl("/og/home.jpg"),
      slogan: ORG.tagline,
      description: defaultDescription,
      foundingDate: "2021",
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
      areaServed: ["Thane", "Chiplun", "Khed", "Raigad"],
      sameAs: [ORG.socials.instagram.href, ORG.socials.facebook.href],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: ORG.name,
      description: defaultDescription,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

const bootScript = `(function(){try{
var d=document.documentElement;
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce){
  d.classList.add('ff-motion');
  var p=location.pathname; var q=new URLSearchParams(location.search);
  var seen=false; try{seen=sessionStorage.getItem('ff-intro-seen')==='1';}catch(e){}
  if((p==='/'||p==='')&&q.get('intro')!=='0'&&(!seen||q.get('intro')==='1')) d.classList.add('intro-playing');
} else { try{sessionStorage.setItem('ff-intro-seen','1');}catch(e){} }
setTimeout(function(){ if(!d.classList.contains('ff-ready')) d.classList.remove('ff-motion','intro-playing'); }, 4500);
}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div id="top" />
        <SmoothScroll />
        <LogoIntro />
        <PageTransition />
        <MotionController />
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
