import manifest from "./imageManifest.json";

export type RecognitionType = "Letter" | "Certificate" | "Newspaper" | "Felicitated";

export type Achievement = {
  slug: string;
  title: string;
  issuer: string;
  date: string;
  dateLabel: string;
  type: RecognitionType;
  image: string;
  w: number;
  h: number;
  alt: string;
  summary: string;
  facts: string[];
  kind: "verified" | "moment";
};

type Meta = { w: number; h: number };
const meta = manifest as Record<string, Meta>;
const src = (file: string) => `/assets/achievements/${file}`;
const dims = (file: string) => meta[`assets/achievements/${file}`] ?? { w: 1200, h: 900 };

function make(a: Omit<Achievement, "image" | "w" | "h"> & { file: string }): Achievement {
  const { file, ...rest } = a;
  return { ...rest, image: src(file), ...dims(file) };
}

/** Verified recognition evidence — every caption is grounded in what the artefact itself says. */
export const ACHIEVEMENTS: Achievement[] = [
  make({
    slug: "wamanrao-certificate-2026",
    title: "Certificate of Appreciation",
    issuer: "Kai. Wamanrao Oka Raktapedhi, Thane",
    date: "2026-06-21",
    dateLabel: "21 June 2026",
    type: "Certificate",
    kind: "verified",
    file: "wamanrao-certificate-2026.webp",
    alt: "Certificate of Appreciation from Kai Wamanrao Oka Raktapedhi recording a blood donation camp by Friendly Faces and Sainath Seva Samiti on 21 June 2026 with 40 voluntary donors",
    summary:
      "A certificate recording a blood donation camp organised by Friendly Faces and Sainath Seva Samiti at Vartak Nagar, Thane, in which 40 voluntary donors gave blood.",
    facts: [
      "Issued by Kai. Wamanrao Oka Raktapedhi, Thane (R.S.S. Janakalyan Samiti, Maharashtra Prant Sanchalit)",
      "Camp held on 21 June 2026 at Vartak Nagar, Thane",
      "40 voluntary donors donated blood",
      "Recognised as a certificate of appreciation — this is recognition evidence, not one of the 15 archive events",
    ],
  }),
  make({
    slug: "sainath-felicitation-2023",
    title: "35th Vardhapan Din Utsav felicitation",
    issuer: "Shri Sainath Seva Samiti, Vartak Nagar, Thane",
    date: "2023-12-21",
    dateLabel: "21 December 2023",
    type: "Felicitated",
    kind: "verified",
    file: "sainath-memento-2023.webp",
    alt: "The Sainath Seva Samiti 35th anniversary memento held in front of a decorated shrine",
    summary:
      "On its 35th anniversary, Shri Sainath Seva Samiti honoured Friendly Faces for support at blood donation camps, free medical camps, work with senior citizens and COVID-19 relief.",
    facts: [
      "Letter dated 21 December 2023 from Shri Sainath Seva Samiti, Vartak Nagar, Thane",
      "Marks the Samiti's 35th Vardhapan Din Utsav (2023)",
      "Cites Friendly Faces' support at blood donation camps, free medical camps, senior citizen work and COVID-19 relief",
    ],
  }),
  make({
    slug: "sainath-letter-2023",
    title: "Felicitation letter",
    issuer: "Shri Sainath Seva Samiti, Vartak Nagar, Thane",
    date: "2023-12-21",
    dateLabel: "21 December 2023",
    type: "Letter",
    kind: "verified",
    file: "sainath-letter-2023.webp",
    alt: "Felicitation letter from Shri Sainath Seva Samiti dated 21 December 2023 praising Friendly Faces for medical camps, blood donation, senior citizen work and COVID-19 relief",
    summary:
      "The letter accompanying the Samiti's 35th-anniversary felicitation, thanking Friendly Faces for standing with the Samiti's medical and community programmes.",
    facts: [
      "Dated 21 December 2023",
      "Presented on the occasion of the Samiti's 35th Vardhapan Din Utsav",
      "Letterhead contact details masked for privacy",
    ],
  }),
  make({
    slug: "sainath-group-2023",
    title: "Memento presentation on the red carpet",
    issuer: "Shri Sainath Seva Samiti, Vartak Nagar, Thane",
    date: "2023-12-21",
    dateLabel: "21 December 2023",
    type: "Felicitated",
    kind: "verified",
    file: "sainath-group-2023.webp",
    alt: "An elder presenting the Sainath Seva Samiti memento to a group of young Friendly Faces members on a red carpet",
    summary: "Another frame from the 21 December 2023 felicitation at Shri Sainath Seva Samiti's 35th anniversary celebrations.",
    facts: ["Same felicitation as the letter and memento, dated 21 December 2023"],
  }),
  make({
    slug: "sainath-stage-2023",
    title: "On stage with the Samiti",
    issuer: "Shri Sainath Seva Samiti, Vartak Nagar, Thane",
    date: "2023-12-21",
    dateLabel: "21 December 2023",
    type: "Felicitated",
    kind: "verified",
    file: "sainath-felicitation-2023.webp",
    alt: "Friendly Faces members being felicitated with a memento on a decorated stage",
    summary: "Friendly Faces members receive the memento on stage during the Samiti's 35th Vardhapan Din Utsav.",
    facts: ["Same felicitation as the letter and memento, dated 21 December 2023"],
  }),
  make({
    slug: "thane-vaibhav-2022",
    title: "“रक्तदान शिबिर उत्स्फूर्त प्रतिसाद”",
    issuer: "Thane Vaibhav, Mai Edition",
    date: "2022-07-13",
    dateLabel: "13 July 2022",
    type: "Newspaper",
    kind: "verified",
    file: "thane-vaibhav-july-2022.webp",
    alt: "Marathi newspaper clipping from Thane Vaibhav, Mai Edition, 13 July 2022, page 8, headlined रक्तदान शिबिर उत्स्फूर्त प्रतिसाद",
    summary:
      "Thane Vaibhav's Mai Edition carried a report on page 8 about the enthusiastic response to the blood donation camp: “रक्तदान शिबिर उत्स्फूर्त प्रतिसाद”.",
    facts: [
      "Published 13 July 2022 in Thane Vaibhav, Mai Edition, page 8",
      "Headline: “रक्तदान शिबिर उत्स्फूर्त प्रतिसाद” (Blood donation camp receives spontaneous response)",
      "Only a low-resolution scan of the clipping is available, so it is displayed as a small artefact",
    ],
  }),
  make({
    slug: "wamanrao-thank-you-letter-2021",
    title: "Thank-you letter for our first camp",
    issuer: "Kai. Wamanrao Oka Raktapedhi, Thane",
    date: "2021-07-18",
    dateLabel: "18 July 2021",
    type: "Letter",
    kind: "verified",
    file: "wamanrao-thank-you-letter-2021.webp",
    alt: "Thank-you letter dated 18 July 2021 from Kai Wamanrao Oka Raktapedhi to Friendly Faces stating that 50 registered aspirants all donated blood",
    summary:
      "A letter from Kai Wamanrao Oka Raktapedhi thanking Friendly Faces after our first blood donation camp: 50 registered aspirants, and every one of them donated.",
    facts: [
      "Dated 18 July 2021 — the day of our first blood donation camp",
      "States that 50 registered aspirants all donated blood",
      "Signed by Surendra Belwalkar, Personal Relations Officer",
      "The signatory's personal mobile number is redacted on the published copy",
    ],
  }),
];

/** Lower-key moments of gratitude that are real photographs but do not carry a legible citation of their own. */
export const MOMENTS: Achievement[] = [
  make({
    slug: "community-felicitation-2024",
    title: "Community felicitation, 2024",
    issuer: "Public felicitation programme",
    date: "2024-01-01",
    dateLabel: "2024",
    type: "Felicitated",
    kind: "moment",
    file: "community-felicitation-2024.webp",
    alt: "Friendly Faces members receiving a trophy and bouquet at a public felicitation in front of a banner marked 2024",
    summary:
      "Members receiving a trophy and bouquet at a public felicitation programme in 2024. We record the moment as it is without claiming any organisation's official endorsement.",
    facts: [
      "Photograph shows a trophy and bouquet presentation before a banner marked 2024",
      "The presenting organisation is not claimed; folder name alone is not treated as proof of official recognition",
    ],
  }),
  make({
    slug: "moment-of-gratitude",
    title: "A bouquet of thanks",
    issuer: "Well-wishers",
    date: "2024-01-01",
    dateLabel: "Undated",
    type: "Felicitated",
    kind: "moment",
    file: "community-felicitation-sandeep.webp",
    alt: "Friendly Faces members sharing a bouquet with well-wishers in front of a Swami Samarth shrine",
    summary:
      "A bouquet presented by well-wishers in front of a Swami Samarth shrine. The photograph carries no date or citation, so we keep it simply as a moment of gratitude.",
    facts: ["Undated photograph; no presenting organisation is stated"],
  }),
];

export const VERIFIED_ACHIEVEMENTS = ACHIEVEMENTS;
export const ALL_EVIDENCE = [...ACHIEVEMENTS, ...MOMENTS];
