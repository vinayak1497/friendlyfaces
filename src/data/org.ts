export const ORG = {
  name: "Friendly Faces",
  shortName: "FF",
  tagline: "Every face deserves a reason to smile.",
  founded: 2021,
  address: {
    line1: "Vartak Nagar, Thane West",
    line2: "Maharashtra, India — 400606",
    full: "Vartak Nagar, Thane West, Maharashtra, India — 400606",
    locality: "Vartak Nagar, Thane West",
    region: "Maharashtra",
    postalCode: "400606",
    country: "IN",
  },
  phone: { display: "84529 84743", href: "tel:+918452984743", e164: "+91 84529 84743" },
  email: { display: "friendlyfaces1405@gmail.com", href: "mailto:friendlyfaces1405@gmail.com" },
  socials: {
    instagram: { label: "Instagram", handle: "@friendlyfaces_org", href: "https://www.instagram.com/friendlyfaces_org/" },
    facebook: { label: "Facebook", handle: "Friendly Faces", href: "https://www.facebook.com/profile.php?id=61587916036055" },
  },
} as const;

/**
 * Canonical origin.
 * ASSUMPTION: the final production domain has not been confirmed. `https://friendlyfaces.org`
 * is a documented placeholder. Set NEXT_PUBLIC_SITE_URL before deploying.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://friendlyfaces.org").replace(/\/$/, "");

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function mailto(subject: string, body?: string) {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `${ORG.email.href}?${params.join("&")}`;
}

export type NavChild = { label: string; href: string; description: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about#our-story", description: "How a storm-hit garden became a movement." },
      { label: "Mission & Vision", href: "/about#mission-vision", description: "Why we do what we do." },
      { label: "Core Values", href: "/about#core-values", description: "Four things we refuse to compromise on." },
      { label: "Our Team", href: "/about/team", description: "The eleven names behind Friendly Faces." },
    ],
  },
  {
    label: "Our Work",
    href: "/events",
    children: [
      { label: "Explore Events", href: "/events", description: "Fifteen initiatives, 2021–2026, on record." },
      { label: "Areas of Focus", href: "/about#areas-of-focus", description: "Health, environment, relief, dignity, culture." },
    ],
  },
  { label: "Achievements", href: "/achievements" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" },
];

export type FocusArea = {
  slug: string;
  index: string;
  title: string;
  short: string;
  description: string;
  eventSlugs: string[];
  accent: "green" | "orange" | "lime" | "ink";
};

export const FOCUS_AREAS: FocusArea[] = [
  {
    slug: "community-health",
    index: "01",
    title: "Community Health",
    short: "Blood donation camps and preventive eye care, organised with medical partners who know the job.",
    description:
      "From our first blood donation camp in July 2021 to the eye check-up camp with Isha Nethralaya in 2025, we help neighbours access care that is easy to postpone. We handle the coordinating, the volunteers and the follow-ups; doctors and blood banks bring the expertise.",
    eventSlugs: ["isha-eye-checkup", "3rd-blood-donation-camp", "2nd-blood-donation-camp", "1st-blood-donation-camp"],
    accent: "orange",
  },
  {
    slug: "environment",
    index: "02",
    title: "Environment & Public Spaces",
    short: "Planting where a storm passed, cleaning where commuters rush, speaking up for the forest next door.",
    description:
      "Our first-ever activity was restoring a storm-damaged garden in 2021. Since then we have joined cleanliness drives at Thane station and peaceful advocacy for Sanjay Gandhi National Park. Small green spaces and big natural ones both deserve people who show up for them.",
    eventSlugs: ["save-sgnp", "thane-station-cleanliness-drive", "tree-plantation-drive"],
    accent: "green",
  },
  {
    slug: "disaster-relief",
    index: "03",
    title: "Disaster Relief",
    short: "Kits packed in Thane, carried to families facing the aftermath of the Konkan floods.",
    description:
      "When the Vashishti River overflowed in July 2021, we collected supplies from residents and friends, packed roughly 50 relief kits with food, clothing, hygiene and blankets, and arranged transport to Chiplun and Khed for a two-day distribution.",
    eventSlugs: ["chiplun-flood-relief-camp"],
    accent: "lime",
  },
  {
    slug: "dignity-companionship",
    index: "04",
    title: "Dignity & Companionship",
    short: "Showing up with essentials — and staying long enough to listen.",
    description:
      "Our Navratri outreach reached Katkari Adivasi families in Bamangarh and Madangarh, with particular attention to women whose households depend on daily-wage work. At Niti Foundation in Yeoor, we visited senior residents on Children's Day simply to listen, laugh and spend time together.",
    eventSlugs: ["old-age-home-visit", "navratri-social-outreach", "corona-tribute"],
    accent: "orange",
  },
  {
    slug: "culture-heritage",
    index: "05",
    title: "Culture & Heritage",
    short: "Folk theatre, historical celebrations and fort replicas that make the past tangible.",
    description:
      "Dashavatar, a traditional theatrical form of the Konkan region, found an urban stage through our 2025 and 2026 programmes. We mark Shiv Jayanti with children's competitions and Powada, and joined Gadkilla Pratishthan at Raigad to craft eleven fort replicas.",
    eventSlugs: ["dashavatar-2026", "raigad-killa-mahotsva", "shiv-janmotsav", "dashavatar-2025"],
    accent: "green",
  },
  {
    slug: "youth-civic-action",
    index: "06",
    title: "Youth Leadership & Civic Action",
    short: "Young people not waiting for permission to make their city a little kinder.",
    description:
      "Friendly Faces began with friends who wanted to help and learned by doing. Volunteering at our camps, drives and cultural programmes is practical civic education: plan, coordinate, show up, thank the people who helped, and do it again next year.",
    eventSlugs: ["save-sgnp", "thane-station-cleanliness-drive", "1st-blood-donation-camp"],
    accent: "ink",
  },
];
