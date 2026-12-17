import type { FocusArea } from "./org";

export const HERO = {
  introText: "THANE-BORN, YOUTH-LED.",
  introLabel: "SINCE 2021.",
  line1: "Eat.",
  line2: "Sleep.",
  line3: "Social Work.",
  line4: "Repeat...",
  lead: "A group of young minds turning everyday kindness into lasting change across Thane and beyond.",
  ctaPrimary: "Explore Our Work",
  ctaPrimaryHref: "/events",
  ctaSecondary: "Join the Movement",
  ctaSecondaryHref: "/get-involved",
  // Hero slideshow — every 5s cross-fade. First slide leads on load.
  slides: [
    {
      src: "/assets/images/hero/people.jpg",
      tag: "Relief",
      caption: "Relief distribution · Konkan",
      position: "50% 34%",
      alt: "Friendly Faces volunteers with families during a relief distribution drive",
    },
    {
      src: "/assets/images/hero/17974218349563065.webp",
      tag: "Health",
      caption: "Blood donation camp · Thane",
      position: "55% 52%",
      alt: "Volunteers and doctors at a Friendly Faces blood donation camp in Thane",
    },
    {
      src: "/assets/images/hero/8c18e153-1961-4cd5-9f30-936723cade0f.png",
      tag: "Our why",
      caption: "Every face deserves a reason to smile",
      position: "52% 42%",
      alt: "Children laughing together outdoors at golden hour",
    },
    {
      src: "/assets/images/hero/sgnp.jpeg",
      tag: "Environment",
      caption: "Save SGNP human chain · Thane",
      position: "50% 45%",
      alt: "Young volunteers holding a Save SGNP, Save Forest, Save Future banner",
    },
    {
      src: "/assets/images/hero/shic.jpeg",
      tag: "Culture",
      caption: "Shiv Janmotsav · Vartak Nagar",
      position: "50% 34%",
      alt: "Children holding certificates on stage at Shiv Janmotsav",
    },
    {
      src: "/assets/images/hero/shiv1.jpeg",
      tag: "Heritage",
      caption: "Dashavatar on stage · Thane",
      position: "50% 30%",
      alt: "Young performers in costume on stage at Dashavatar",
    },
  ],
} as const;

/** Curly-brace fragments are highlighted during the scroll-driven reveal. */
export const MANIFESTO =
  "Change doesn't always arrive with a grand plan. Sometimes it starts with a {storm-hit garden}, a spare Saturday, a neighbour who knows a neighbour. We are a group of young people in Thane who believe that {showing up} — again and again — is the most powerful thing a community can do. Every camp, every classroom, every fort replica and every relief kit is one more {reason to smile.}";

export const WHY_REASONS = [
  {
    index: "01",
    title: "We start where we live.",
    body: "Our first drive began in a storm-hit garden in Thane. Our camps, cleanliness drives and cultural evenings still begin with a need close to home — noticed by people who live here, not imported from a proposal.",
    tag: "Local by instinct",
    accent: "green" as const,
  },
  {
    index: "02",
    title: "We keep coming back.",
    body: "One blood camp is a good day. Three camps, an annual eye check-up and two editions of Dashavatar are a habit. We want our presence in people's lives to be predictable, not occasional.",
    tag: "Consistency over spectacle",
    accent: "orange" as const,
  },
  {
    index: "03",
    title: "We make room for culture.",
    body: "A folk theatre stage, a child's Powada, a hand-built fort replica — heritage and health belong in the same conversation about a good life. We bring the same seriousness to a lantern as to a relief kit.",
    tag: "Care includes culture",
    accent: "lime" as const,
  },
];

export const MISSION =
  "To bring people together around the needs that matter most — health, environment, culture and dignity — and turn everyday kindness into consistent community action.";

export const VISION =
  "A society where every face, whatever its circumstances, has a reason to smile — and a part to play in someone else's.";

export const CORE_VALUES = [
  {
    index: "01",
    title: "Dignity First",
    subtitle: "Help that never looks down.",
    body: "Whether we are packing a relief kit, checking in on a senior resident or handing over supplies at a doorstep, people are never a photo opportunity. We ask, we listen, and we leave space for choice.",
    accent: "orange" as const,
  },
  {
    index: "02",
    title: "Collective Action",
    subtitle: "Many hands, no heroes.",
    body: "A blood camp works because a donor, a doctor, a blood bank coordinator and a volunteer with a clipboard all show up. We credit the group, share the work and stay suspicious of single-person glory.",
    accent: "green" as const,
  },
  {
    index: "03",
    title: "Consistency",
    subtitle: "Again, and then again.",
    body: "We measure ourselves by what we repeat, not by what we announce. Recurring camps, annual festivals and follow-through are how a one-time gesture becomes part of the neighbourhood's rhythm.",
    accent: "lime" as const,
  },
  {
    index: "04",
    title: "Cultural Rootedness",
    subtitle: "Proudly from here.",
    body: "Dashavatar, Powada, the forts of Raigad and the forests of Thane are not decoration for our work — they are the reasons we love this place. We learn from local knowledge before we try to lead.",
    accent: "orange" as const,
  },
];

export const COMMITMENTS = [
  {
    index: "01",
    keyword: "Young people at the centre.",
    body: "We are a youth-led team. Big responsibilities are given to people who are still learning, with room to ask questions and make mistakes.",
  },
  {
    index: "02",
    keyword: "Local first.",
    body: "We begin with Thane's streets, stations, gardens and institutions — and stay accountable to the people we meet there.",
  },
  {
    index: "03",
    keyword: "No spectacle, just service.",
    body: "No staged tears, no exaggerated claims. We publish real work with real context, including the parts that are modest.",
  },
  {
    index: "04",
    keyword: "Care with every resource.",
    body: "Supplies donated by residents and well-wishers are packed, counted and carried with care. We only report figures we can trace.",
  },
  {
    index: "05",
    keyword: "Culture is care.",
    body: "Folk arts, history and festivals shape how a community sees itself. We treat them as essential, not extra.",
  },
  {
    index: "06",
    keyword: "Keep showing up.",
    body: "We would rather return next year than launch something new every month. Consistency is our favourite form of ambition.",
  },
];

export const IMPACT_STATS = [
  {
    value: 15,
    prefix: "",
    suffix: "",
    display: "15",
    label: "community initiatives",
    body: "Documented on this site from May 2021 to November 2026 — from a garden after a storm to a folk theatre stage.",
    tone: "white" as const,
    source: "15 events in our archive, 2021–2026",
  },
  {
    value: 137,
    prefix: "~",
    suffix: "",
    display: "~137",
    label: "blood donations across our first three camps",
    body: "Approximate total from the 2021, 2022 and 2023 camps, held with Wamanrao Blood Bank at Sai Baba Mandir, Thane.",
    tone: "lime" as const,
    source: "Event descriptions: ~50 + ~42 + ~45 donors",
  },
  {
    value: 50,
    prefix: "~",
    suffix: "",
    display: "~50",
    label: "flood relief kits for Chiplun & Khed",
    body: "Food, clothing, hygiene supplies and blankets assembled in Thane and distributed over two days after the July 2021 floods.",
    tone: "orange" as const,
    source: "Chiplun Flood Relief Camp description",
  },
  {
    value: 50,
    prefix: "",
    suffix: "+",
    display: "50+",
    label: "people attended our eye check-up camp",
    body: "Vision screening with Isha Nethralaya at Sai Baba Mandir in July 2025, with particular outreach to senior citizens.",
    tone: "white" as const,
    source: "Isha Eye Checkup description",
  },
  {
    value: 11,
    prefix: "",
    suffix: "",
    display: "11",
    label: "fort replicas crafted at Raigad",
    body: "Built over two days with Gadkilla Pratishthan to help younger visitors touch and understand Maharashtra's fort heritage.",
    tone: "lime" as const,
    source: "Raigad Killa Mahotsva description",
  },
  {
    value: 4,
    prefix: "",
    suffix: "",
    display: "4",
    label: "places across Maharashtra in our footprints",
    body: "Thane is home. Our work has also reached Chiplun, Khed and Raigad — and we remain open to where the next need leads.",
    tone: "orange" as const,
    source: "Thane · Chiplun · Khed · Raigad",
  },
];

export type Footprint = {
  id: string;
  name: string;
  region: string;
  x: number;
  y: number;
  labelDx?: number;
  labelDy?: number;
  anchor?: "start" | "end" | "middle";
  blurb: string;
  highlights: string[];
  eventSlugs: string[];
};

export const FOOTPRINTS: Footprint[] = [
  {
    id: "thane",
    name: "Thane",
    region: "Home base · Maharashtra",
    x: 172,
    y: 120,
    labelDx: 20,
    labelDy: -14,
    anchor: "start",
    blurb:
      "Everything begins here: blood donation camps and eye check-ups at Sai Baba Mandir, cleanups at Thane station, visits in Yeoor, a garden restored after the storm, and Dashavatar on stage.",
    highlights: ["Vartak Nagar", "Yeoor", "Chitalsar-Manpada", "Thane station"],
    eventSlugs: [
      "dashavatar-2026",
      "save-sgnp",
      "shiv-janmotsav",
      "dashavatar-2025",
      "isha-eye-checkup",
      "3rd-blood-donation-camp",
      "thane-station-cleanliness-drive",
      "2nd-blood-donation-camp",
      "old-age-home-visit",
      "corona-tribute",
      "1st-blood-donation-camp",
      "tree-plantation-drive",
    ],
  },
  {
    id: "chiplun",
    name: "Chiplun",
    region: "Konkan · Maharashtra",
    x: 388,
    y: 486,
    labelDx: 18,
    labelDy: 6,
    anchor: "start",
    blurb:
      "In July 2021, after the Vashishti River flooded Chiplun and surrounding communities, our team arranged transport of relief kits from Thane for a two-day distribution.",
    highlights: ["Flood relief", "~50 kits assembled in Thane", "Two-day distribution"],
    eventSlugs: ["chiplun-flood-relief-camp"],
  },
  {
    id: "khed",
    name: "Khed",
    region: "Konkan · Maharashtra",
    x: 332,
    y: 430,
    labelDx: -18,
    labelDy: -4,
    anchor: "end",
    blurb:
      "Relief kits from the same 2021 collection reached families in Khed, alongside Chiplun — part of the same two-day distribution drive.",
    highlights: ["Flood relief", "Food, clothing & hygiene kits", "Reached with Chiplun"],
    eventSlugs: ["chiplun-flood-relief-camp"],
  },
  {
    id: "raigad",
    name: "Raigad",
    region: "Konkan · Maharashtra",
    x: 244,
    y: 258,
    labelDx: -18,
    labelDy: 6,
    anchor: "end",
    blurb:
      "At Raigad Killa Mahotsva in November 2026, we joined Gadkilla Pratishthan to build 11 fort replicas over two days — making the Maratha legacy tangible for young visitors.",
    highlights: ["11 fort replicas", "Two days with Gadkilla Pratishthan", "November 2026"],
    eventSlugs: ["raigad-killa-mahotsva"],
  },
];

export const GIVE_WAYS = [
  {
    index: "01",
    title: "Time",
    body: "Join a camp, pack kits, help at registration or spend an afternoon with senior residents. If you can give a few hours, we can find a useful place for them.",
    action: "volunteer",
    accent: "orange" as const,
  },
  {
    index: "02",
    title: "Skills",
    body: "Designers, photographers, performers, accountants, event organisers, translators — whatever you are good at, our team can almost certainly use it.",
    action: "skills",
    accent: "green" as const,
  },
  {
    index: "03",
    title: "Resources",
    body: "Saplings, relief supplies, venue space, printing, refreshments, transport. In-kind help stretches every initiative further. We do not collect money through this website.",
    action: "resources",
    accent: "lime" as const,
  },
  {
    index: "04",
    title: "Voice",
    body: "Share our camps with someone who can donate blood, lend your voice to a peaceful civic campaign, or simply tell a neighbour what we are doing next.",
    action: "awareness",
    accent: "orange" as const,
  },
  {
    index: "05",
    title: "Ideas",
    body: "Know a garden that needs restoring, a family that needs supplies or a folk artist who deserves a stage? Suggest an initiative — our best work starts with local knowledge.",
    action: "initiative",
    accent: "green" as const,
  },
  {
    index: "06",
    title: "Network",
    body: "Connect us with doctors, blood banks, schools, cultural groups, public institutions or neighbours who share our values. Collaboration is how small teams do big things.",
    action: "collaborate",
    accent: "lime" as const,
  },
];

export const STORY_CHAPTERS = [
  {
    year: "2021",
    kicker: "Chapter 01 — A garden after the storm",
    title: "It started with a storm.",
    body: "In May 2021, a severe storm uprooted trees, damaged a residential garden and disturbed local bird habitats in Thane. A group of friends decided not to wait for someone else to fix it. They cleared debris and planted tulsi, coconut, neem and jasmine saplings. That small act of repair became Friendly Faces.",
    eventSlugs: ["tree-plantation-drive"],
  },
  {
    year: "2021–22",
    kicker: "Chapter 02 — From one camp to a habit",
    title: "Then we learned to keep showing up.",
    body: "Two months later, during the COVID-19 pandemic, we coordinated our first blood donation camp with Wamanrao Blood Bank. When the Vashishti River flooded Chiplun and Khed, supporters in Thane helped us send roughly 50 relief kits across the Konkan. Through Navratri, an old age home visit and a lantern for frontline workers, service became a rhythm.",
    eventSlugs: ["1st-blood-donation-camp", "chiplun-flood-relief-camp", "navratri-social-outreach", "old-age-home-visit", "corona-tribute"],
  },
  {
    year: "2022–25",
    kicker: "Chapter 03 — Care beyond the camp",
    title: "We widened what care means.",
    body: "A second blood camp and a cleanliness drive at Thane station were followed by a third camp in 2023. In 2025 we added preventive eye care with Isha Nethralaya — and brought Dashavatar, the folk theatre of the Konkan, to an urban stage for the first time.",
    eventSlugs: ["2nd-blood-donation-camp", "thane-station-cleanliness-drive", "3rd-blood-donation-camp", "isha-eye-checkup", "dashavatar-2025"],
  },
  {
    year: "2026",
    kicker: "Chapter 04 — Roots, forts and forests",
    title: "Rooted here, speaking up for here.",
    body: "Children took centre stage at Shiv Janmotsav. On a rain-soaked July morning we joined the Mission Save SGNP human chain for Thane's forest. In November we built 11 fort replicas at Raigad and returned with a second Dashavatar production. Five years in, the circle of people who show up has grown — and that is still the whole idea.",
    eventSlugs: ["shiv-janmotsav", "save-sgnp", "raigad-killa-mahotsva", "dashavatar-2026"],
  },
];

export const MILESTONES = [
  { year: "2021", text: "Tree plantation, first blood camp, flood relief, Navratri outreach, old age home visit, Corona Tribute." },
  { year: "2022", text: "Second blood donation camp and Thane station cleanliness drive." },
  { year: "2023", text: "Third blood donation camp; felicitated by Shri Sainath Seva Samiti." },
  { year: "2025", text: "Eye check-up camp with Isha Nethralaya; first Dashavatar programme." },
  { year: "2026", text: "Shiv Janmotsav, Save SGNP, Raigad Killa Mahotsva, second Dashavatar and a 40-donor camp recognised by Wamanrao Oka Raktapedhi." },
];

export const GIVE_ACTION_KEYS = ["volunteer", "collaborate", "initiative", "skills", "resources", "awareness"] as const;
export type GiveActionKey = (typeof GIVE_ACTION_KEYS)[number];

export const FOCUS_AREAS_REF: FocusArea[] = [];
