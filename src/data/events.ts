import manifest from "./imageManifest.json";

export type EventCategory = "Health" | "Environment" | "Culture" | "Heritage" | "Community" | "Relief";

export const EVENT_CATEGORIES: EventCategory[] = ["Health", "Environment", "Culture", "Heritage", "Community", "Relief"];

export type EventStat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  note?: string;
};

export type GalleryImage = {
  src: string;
  w: number;
  h: number;
  alt: string;
};

export type FriendlyEvent = {
  slug: string;
  name: string;
  date: string;
  dateLabel: string;
  year: number;
  category: EventCategory;
  location?: string;
  summary: string;
  description: string;
  stats: EventStat[];
  cover: GalleryImage;
  gallery: GalleryImage[];
  featured: boolean;
  /** Short editorial framing shown beside the description, using only facts in the source description. */
  context: string;
};

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

type ImageMeta = { w: number; h: number };
const meta = manifest as Record<string, ImageMeta>;

function gallery(slug: string, alts: string[]): GalleryImage[] {
  return alts.map((alt, i) => {
    const n = String(i + 1).padStart(2, "0");
    const src = `/assets/events/${slug}/${n}.webp`;
    const dims = meta[src.replace(/^\//, "")] ?? { w: 1200, h: 800 };
    return { src, w: dims.w, h: dims.h, alt };
  });
}

type RawEvent = Omit<FriendlyEvent, "cover" | "gallery" | "dateLabel" | "year"> & { alts: string[] };

const RAW: RawEvent[] = [
  {
    slug: "dashavatar-2026",
    name: "Dashavatar 2026",
    date: "2026-11-28",
    category: "Culture",
    summary:
      "The second edition of our Dashavatar programme, staging the devotional story “Dudhachi Saai, Swami Majhe Aaai” for an urban audience.",
    context: "Returning for a second year, we brought Konkan's traditional theatre back to the stage — with performers, families and seniors in the same hall.",
    description:
      "Encouraged by the community's response to our first Dashavatar programme, Friendly Faces returned with a second edition celebrating the enduring appeal of Konkan's traditional theatre. This year's production, titled “Dudhachi Saai, Swami Majhe Aaai”, centred on the story of Swami Samarth Maharaj, bringing devotional storytelling and regional performance traditions together on stage. The event continued our efforts to provide traditional artists with a platform and create opportunities for urban audiences to experience Maharashtra's cultural roots. By bringing children, adults and senior citizens together through a shared artistic experience, the initiative reinforced the importance of preserving living traditions across generations. We sincerely thank the performers, supporters and audience whose enthusiasm encouraged us to continue this cultural journey.",
    stats: [],
    featured: true,
    alts: [
      "Dashavatar 2026 performers in costume on a brightly lit stage",
      "A dramatic scene from the Dashavatar 2026 production",
      "Performers in traditional costume during the second Dashavatar programme",
      "A devotional stage scene from “Dudhachi Saai, Swami Majhe Aaai”",
      "The cast assembled across the stage at Dashavatar 2026",
      "Musicians and performers on stage during Dashavatar 2026",
    ],
  },
  {
    slug: "raigad-killa-mahotsva",
    name: "Raigad Killa Mahotsva",
    date: "2026-11-27",
    category: "Heritage",
    location: "Raigad, Maharashtra",
    summary:
      "With Gadkilla Pratishthan at Raigad, our team built 11 fort replicas over two days to celebrate Maharashtra's historic forts.",
    context: "Eleven replicas, two days, one fort-lover's invitation — making Maratha military architecture something a child could hold and examine.",
    description:
      "A proud milestone in our cultural journey, Friendly Faces joined Gadkilla Pratishthan at Raigad to contribute to a celebration of Maharashtra's historic forts. Working together over two days, our team created 11 fort replicas, showcasing the architectural ingenuity and historical significance of the Maratha legacy. The initiative held particular relevance following the 2025 inscription of the Maratha Military Landscapes of India on the UNESCO World Heritage List, comprising 12 historic fortifications, including Raigad. The wider heritage celebrations at Raigad also featured a fort conservation campaign and the presence of Maharashtra Deputy Chief Minister Eknath Shinde. Through our contribution, Friendly Faces sought to make history tangible and encourage younger generations to appreciate and preserve this remarkable heritage. We are grateful to Gadkilla Pratishthan and everyone who supported our team's participation.",
    stats: [
      { value: 11, label: "fort replicas crafted", note: "Created with Gadkilla Pratishthan" },
      { value: 2, label: "days of work at Raigad" },
    ],
    featured: true,
    alts: [
      "A handcrafted fort replica displayed at the Raigad Killa Mahotsva",
      "Visitors examining the miniature fort replicas at Raigad",
      "Group photograph at the Raigad heritage celebration",
    ],
  },
  {
    slug: "save-sgnp",
    name: "Save SGNP",
    date: "2026-07-05",
    category: "Environment",
    location: "Chitalsar-Manpada, Thane",
    summary:
      "Our volunteers joined the Mission Save SGNP campaign — a peaceful human chain and signature campaign in heavy monsoon rain.",
    context: "A wider citizens' campaign for Sanjay Gandhi National Park; our team joined the chain, carried placards and collected signatures.",
    description:
      "Standing for the protection of Thane's natural heritage, Friendly Faces joined the Mission Save SGNP campaign to advocate for Sanjay Gandhi National Park and its surrounding forest ecosystems. Despite heavy monsoon rainfall, more than 1,000 citizens reportedly gathered near Chitalsar-Manpada in Thane to form a peaceful human chain. The wider campaign called for the protection of 193 acres of land, raised concerns about proposed infrastructure and biodiversity park projects, and highlighted the rights of Adivasi communities. Our team participated in peaceful public advocacy and a signature campaign, lending its voice to the demand for environmentally responsible urban development. The initiative reflected our belief that forests, wildlife and local communities deserve consideration in decisions shaping the city's future. We salute the citizens and environmental groups who stood together for conservation.",
    stats: [
      { value: 1000, suffix: "+", label: "citizens reportedly in the human chain", note: "Wider campaign figure, not Friendly Faces' own count" },
      { value: 193, label: "acres the wider campaign sought to protect", note: "Mission Save SGNP demand" },
    ],
    featured: true,
    alts: [
      "Friendly Faces volunteers holding placards in the rain at the Save SGNP human chain",
      "A volunteer in rainwear holding a hand-painted forest placard",
      "Protesters gathered along a tree-lined road in heavy monsoon rain",
      "Residents walking with banners near Chitalsar-Manpada, Thane",
      "A closer view of volunteers at the Save SGNP peaceful gathering",
    ],
  },
  {
    slug: "shiv-janmotsav",
    name: "Shiv Janmotsav",
    date: "2026-02-19",
    category: "Culture",
    summary:
      "A day of drawing, essay-writing and fancy-dress competitions for children, plus a Powada performance by Krushnai Suhas Fondke.",
    context: "History through colouring pencils, costumes and a live Powada — children leading the celebration of Shivaji Maharaj's legacy.",
    description:
      "To commemorate the birth anniversary of Chhatrapati Shivaji Maharaj, Friendly Faces organised a day of cultural and educational activities designed especially for children. Drawing and essay-writing competitions encouraged young participants to explore his history, leadership and legacy through their own creativity. A fancy-dress competition brought Maharashtra's historical and social reform icons to life, with children portraying figures including Chhatrapati Shivaji Maharaj, Chhatrapati Sambhaji Maharaj, Mahatma Jyotirao Phule and Savitribai Phule. A special Powada performance by young artist Krushnai Suhas Fondke added a traditional musical dimension to the celebration. The initiative encouraged historical awareness, confidence, artistic expression and respect for Maharashtra's heritage. We applaud the enthusiasm of every participating child and thank their families and supporters for making the celebration meaningful.",
    stats: [],
    featured: true,
    alts: [
      "Children in fancy dress portraying historical figures at Shiv Janmotsav",
      "A young participant dressed as a Maratha warrior at Shiv Janmotsav",
      "Children and families gathered for Shiv Janmotsav activities",
      "A child's drawing and certificate from the Shiv Janmotsav competitions",
      "Young participants with their artwork and certificates",
    ],
  },
  {
    slug: "dashavatar-2025",
    name: "Dashavatar 2025",
    date: "2025-10-24",
    category: "Culture",
    summary:
      "Our first Dashavatar programme brought the traditional folk theatre of the Konkan region to an urban audience.",
    context: "A bridge between generations: new to the children, familiar to their grandparents, and a platform for local performers.",
    description:
      "Friendly Faces expanded its community initiatives into cultural preservation by bringing Dashavatar, a traditional theatrical art form of the Konkan region, to an urban audience. Rooted in mythology, music, expressive performance and regional storytelling, Dashavatar represents a treasured part of Maharashtra's living cultural heritage. The event was conceived as a bridge between generations: an introduction to traditional theatre for children, a reminder of childhood memories for adults and an opportunity for senior citizens to reconnect with the cultural experiences of their earlier lives. By creating a platform for traditional performers, Friendly Faces sought to recognise local artistic talent and encourage continued appreciation of regional folk arts. We extend our heartfelt gratitude to the artists, supporters and audience members who helped bring this cultural experience to life.",
    stats: [],
    featured: true,
    alts: [
      "The first Dashavatar programme performing on stage",
      "A character in vibrant costume and makeup during Dashavatar 2025",
      "Two performers in a mythological scene from Dashavatar 2025",
      "A solo expressive moment from the Dashavatar 2025 stage",
      "The ensemble on stage at the close of Dashavatar 2025",
    ],
  },
  {
    slug: "isha-eye-checkup",
    name: "Isha Eye Checkup",
    date: "2025-07-06",
    category: "Health",
    location: "Sai Baba Mandir, Thane",
    summary:
      "An eye check-up camp with Isha Nethralaya, welcoming more than 50 people for vision screening.",
    context: "Preventive eye care made easier to reach — especially for senior citizens — with Isha Nethralaya's medical team.",
    description:
      "Recognising the importance of preventive eye care, Friendly Faces organised an eye checkup camp at Sai Baba Mandir in association with Isha Nethralaya. The initiative aimed to make basic vision screening more accessible, particularly for senior citizens and individuals who wished to better understand their eye health. More than 50 people attended the camp, receiving an opportunity to have their vision assessed by healthcare professionals. The event encouraged greater awareness of routine eye examinations and the importance of seeking timely professional advice for vision-related concerns. Through this collaboration, Friendly Faces reaffirmed its commitment to community healthcare and preventive well-being. We sincerely thank Isha Nethralaya, the participating medical professionals, volunteers and attendees for contributing to the initiative.",
    stats: [{ value: 50, suffix: "+", label: "people attended the eye check-up camp" }],
    featured: true,
    alts: [
      "Group photograph of the Isha Eye Checkup team at Sai Baba Mandir, Thane",
      "A healthcare professional checking a senior citizen's vision at the camp",
      "Volunteers assisting an elderly attendee during eye screening",
      "A doctor performing an eye examination at the Isha Nethralaya camp",
      "A senior citizen receiving vision screening at Sai Baba Mandir",
    ],
  },
  {
    slug: "3rd-blood-donation-camp",
    name: "3rd Blood Donation Camp",
    date: "2023-07-23",
    category: "Health",
    summary:
      "Our third blood donation camp collected approximately 45 donations — taking the first three camps to about 137 together.",
    context: "Year after year, same cause. Roughly 45 donations were collected, with the potential to support up to 135 patients through component separation.",
    description:
      "Friendly Faces continued its commitment to voluntary blood donation with the third edition of its blood donation camp. Approximately 45 donations were collected, potentially benefiting up to 135 patients through appropriate component separation and clinical use. With this initiative, our first three camps together recorded approximately 137 donations, representing a potential contribution to the treatment of up to 411 patients. The achievement reflects the sustained generosity of donors and the dedication of volunteers who believe that community-led healthcare initiatives can make a meaningful difference. By returning to this cause year after year, Friendly Faces sought to encourage regular donation and reinforce the importance of maintaining an adequate blood supply. We thank every donor, healthcare professional and supporter who contributed to this continuing journey.",
    stats: [
      { value: 45, prefix: "~", label: "donations collected at the third camp" },
      { value: 135, prefix: "up to ", label: "patients potentially supported through component separation", note: "Potential, not confirmed outcomes" },
      { value: 137, prefix: "~", label: "donations across the first three camps", note: "1st, 2nd and 3rd camps combined" },
    ],
    featured: false,
    alts: [
      "Volunteers and donors at the third Friendly Faces blood donation camp",
      "A donor seated with a volunteer at the 2023 blood donation camp",
      "A participant holding a certificate at the third blood donation camp",
      "A volunteer assisting at the registration desk",
      "A donor resting after donating blood at the camp",
    ],
  },
  {
    slug: "thane-station-cleanliness-drive",
    name: "Thane Station Cleanliness Drive",
    date: "2022-08-20",
    category: "Environment",
    location: "Thane railway station, Thane",
    summary:
      "Invited by Salute Veer, our volunteers joined a Swachh Bharat Abhiyan cleanliness drive at Thane railway station.",
    context: "A cleaner station is a shared effort — our young volunteers worked alongside the wider drive and railway staff.",
    description:
      "In support of the Swachh Bharat Abhiyan, Friendly Faces joined a cleanliness initiative at Thane railway station following an invitation from Salute Veer. Our volunteers contributed to maintaining a cleaner public environment and promoting civic responsibility among commuters and residents. Working alongside the wider initiative, the team highlighted the importance of respecting shared infrastructure and supporting the railway personnel who maintain it every day. The drive was especially encouraging for our young volunteers, reinforcing the value of cooperation between citizens, community organisations and public institutions. We extend our appreciation to Salute Veer, the Central Railway team and the station staff for their support and for encouraging youth participation in public cleanliness initiatives.",
    stats: [],
    featured: false,
    alts: ["Friendly Faces volunteers taking part in the cleanliness drive at Thane railway station"],
  },
  {
    slug: "2nd-blood-donation-camp",
    name: "2nd Blood Donation Camp",
    date: "2022-07-10",
    category: "Health",
    location: "Sai Baba Mandir, Thane",
    summary:
      "Returning to Sai Baba Mandir with Wamanrao Blood Bank, our second camp collected approximately 42 donations.",
    context: "A recurring responsibility, not a one-time crisis response — roughly 42 donations, with the potential to help up to 126 patients.",
    description:
      "Building on the experience of our inaugural blood donation initiative, Friendly Faces returned to Sai Baba Mandir in collaboration with Wamanrao Blood Bank to organise its second camp. The objective was to sustain community participation in voluntary blood donation and support the ongoing needs of patients who depend on a reliable blood supply. Approximately 42 donations were collected, with the potential to benefit up to 126 patients when suitable blood components are separated and used. This second edition reflected our commitment to making healthcare-focused community service a recurring responsibility rather than a one-time response to a crisis. We express our sincere gratitude to the donors, medical team and volunteers whose cooperation helped strengthen a culture of voluntary donation.",
    stats: [
      { value: 42, prefix: "~", label: "donations collected" },
      { value: 126, prefix: "up to ", label: "patients potentially supported through component separation", note: "Potential, not confirmed outcomes" },
    ],
    featured: false,
    alts: [
      "A donor and volunteer at the second blood donation camp",
      "Volunteers from Friendly Faces at the second blood donation camp",
      "A participant donating blood at Sai Baba Mandir, Thane",
      "Group photo of volunteers and medical staff at the 2022 camp",
    ],
  },
  {
    slug: "old-age-home-visit",
    name: "Old Age Home Visit",
    date: "2021-11-14",
    category: "Community",
    location: "Niti Foundation, Yeoor, Thane",
    summary:
      "On Children's Day, we visited Niti Foundation in Yeoor to share stories, laughter and time with senior residents.",
    context: "No supplies to distribute, no schedule to rush — just companionship and conversation across generations.",
    description:
      "On Children's Day, Friendly Faces chose to celebrate the joy of childhood across generations by visiting Niti Foundation in Yeoor, Thane. The initiative centred on companionship, meaningful conversations and the simple happiness of spending time together. Our volunteers listened to residents' stories, learned about their experiences and shared moments of warmth and laughter. The visit offered an opportunity to recognise the wisdom, individuality and emotional needs of senior citizens while strengthening intergenerational connections. For our young team, the blessings, advice and heartfelt smiles received throughout the visit were an invaluable experience. We thank the residents and the foundation for welcoming us and reminding us that social service is as much about giving time and attention as it is about providing material support.",
    stats: [],
    featured: false,
    alts: [
      "A Friendly Faces volunteer sharing a light moment with a senior resident at Niti Foundation",
      "A volunteer sitting and listening to a senior citizen at Niti Foundation, Yeoor",
      "A warm conversation between a young volunteer and a senior resident",
      "Collage of moments from the Children's Day visit to Niti Foundation",
    ],
  },
  {
    slug: "corona-tribute",
    name: "Corona Tribute",
    date: "2021-11-04",
    category: "Community",
    summary:
      "For Diwali 2021, we crafted a traditional kandil honouring the doctors, police, armed forces and frontline workers of the pandemic.",
    context: "A festival of lights turned into a public thank-you note — drawn by hand on a Diwali kandil.",
    description:
      "During Diwali 2021, Friendly Faces dedicated its celebrations to the frontline personnel whose service helped society navigate the COVID-19 pandemic. Our team created a specially designed traditional kandil featuring illustrations of doctors, police officers, armed forces personnel and other heroes of public service. Through this creative initiative, a familiar symbol of Diwali became a medium for public awareness, gratitude and remembrance. The tribute encouraged the community to reflect on the dedication and sacrifices of those who continued serving others during an exceptionally challenging period. By combining artistic expression with social responsibility, Friendly Faces celebrated the festival of lights with a message of unity, hope and appreciation for the people who stood by society when it needed them most.",
    stats: [],
    featured: false,
    alts: [
      "Volunteers making a hand-painted Corona Tribute kandil for Diwali 2021",
      "A finished kandil lantern reading “A BIG SALUTE!” to corona warriors",
      "The Corona Tribute lantern glowing with hand-drawn frontline workers",
      "Close view of the “CORONA WARRIORS” lantern artwork",
    ],
  },
  {
    slug: "navratri-social-outreach",
    name: "Navratri Social Outreach",
    date: "2021-10-21",
    category: "Community",
    location: "Bamangarh & Madangarh",
    summary:
      "We marked Navratri with Katkari Adivasi families in Bamangarh and Madangarh, distributing essentials and listening to their experiences.",
    context: "Navratri's spirit of strength and dignity, carried beyond the festival ground to daily-wage households.",
    description:
      "Inspired by Navratri's celebration of strength, dignity and resilience, Friendly Faces chose to mark the festival through meaningful community service. Our volunteers reached out to Katkari Adivasi families in the Bamangarh and Madangarh regions, with particular attention to women whose households depend on daily-wage employment. With contributions from generous well-wishers, the team distributed essential supplies including rice, semolina, sugar, salt, packaged food, biscuits, fruits, soap, sanitary pads and masks. Beyond material assistance, volunteers spent time listening to the community and understanding the challenges families face in maintaining their livelihoods. The initiative brought the spirit of Navratri beyond traditional festivities, placing compassion, respect and solidarity at its heart. We sincerely appreciate every supporter who helped make this outreach possible.",
    stats: [],
    featured: false,
    alts: [
      "Friendly Faces volunteers distributing supplies with Katkari Adivasi families during Navratri",
      "A volunteer handing over essential supplies to a woman at Bamangarh",
      "Group photo with community members during the Navratri social outreach",
    ],
  },
  {
    slug: "chiplun-flood-relief-camp",
    name: "Chiplun Flood Relief Camp",
    date: "2021-07-31",
    category: "Relief",
    location: "Chiplun & Khed, Maharashtra",
    summary:
      "After the Vashishti River floods, we assembled roughly 50 relief kits in Thane and arranged a two-day distribution in Chiplun and Khed.",
    context: "Food, clothing, hygiene supplies and blankets — packed by supporters in Thane and carried across the Konkan boundary.",
    description:
      "In July 2021, exceptionally heavy rainfall and the overflowing Vashishti River devastated Chiplun and surrounding communities in Maharashtra's Konkan region. Homes and roads were inundated, leaving families struggling to access basic necessities. Responding to this humanitarian crisis, Friendly Faces mobilised contributions from residents, friends and well-wishers in Thane. Our team assembled approximately 50 relief kits and arranged transport to Chiplun and Khed for a two-day distribution initiative. The kits included rice, wheat, sugar, semolina, salt, biscuits, packaged food, clothing for all age groups, soap, toothpaste, sanitary pads, masks and blankets. By reaching families facing displacement and hardship, our volunteers offered practical assistance during a difficult period of recovery. This initiative stands as a testament to the generosity of our supporters and the power of collective action beyond geographical boundaries.",
    stats: [
      { value: 50, prefix: "~", label: "relief kits assembled" },
      { value: 2, label: "days of distribution in Chiplun & Khed" },
    ],
    featured: true,
    alts: [
      "Relief kits being handed to families affected by the Chiplun floods",
      "Friendly Faces volunteers carrying relief material in Chiplun",
      "Relief distribution underway with a waiting community",
      "Volunteers organising flood relief kits for transport",
      "A view of relief distribution in the flood-affected region",
      "Wider view of the Chiplun flood relief distribution",
    ],
  },
  {
    slug: "1st-blood-donation-camp",
    name: "1st Blood Donation Camp",
    date: "2021-07-18",
    category: "Health",
    location: "Sai Baba Mandir, Thane",
    summary:
      "Our first blood donation camp with Wamanrao Blood Bank at Sai Baba Mandir drew approximately 50 donors during the pandemic.",
    context: "At a time when COVID-19 had disrupted regular donations, young volunteers and healthcare workers made it safe and simple to give blood.",
    description:
      "At a time when the COVID-19 pandemic disrupted regular blood donations and placed immense pressure on healthcare services, Friendly Faces organised its first blood donation camp at Sai Baba Mandir in collaboration with Wamanrao Blood Bank. Our volunteers coordinated donor appointments in advance, assisted medical professionals and arranged refreshments and an air-conditioned venue to ensure a comfortable donation experience. Approximately 50 donors came forward, contributing blood that could potentially benefit up to 150 patients through component separation. The initiative demonstrated how young volunteers, healthcare professionals and responsible citizens could work together to address an urgent public health need. We remain deeply grateful to every donor and medical professional who made this milestone possible.",
    stats: [
      { value: 50, prefix: "~", label: "donors came forward" },
      { value: 150, prefix: "up to ", label: "patients potentially supported through component separation", note: "Potential, not confirmed outcomes" },
    ],
    featured: false,
    alts: [
      "Donors and volunteers at the first Friendly Faces blood donation camp",
      "A volunteer assisting at the first blood donation camp at Sai Baba Mandir",
      "Wide view of the first blood donation camp, July 2021",
    ],
  },
  {
    slug: "tree-plantation-drive",
    name: "Tree Plantation Drive",
    date: "2021-05-23",
    category: "Environment",
    summary:
      "Where it all began: after a severe storm, volunteers restored a damaged residential garden and planted tulsi, coconut, neem and jasmine saplings.",
    context: "Our first initiative — turning a storm-affected garden back into a space of renewed hope.",
    description:
      "Friendly Faces began its journey with a commitment to environmental responsibility. Following a severe storm that uprooted trees, damaged a residential garden and disturbed local bird habitats, our team came together to restore the affected green space. Volunteers cleared debris and planted four tulsi plants, three coconut saplings, two neem saplings, two jasmine plants and several other varieties. The initiative encouraged residents to take ownership of their surroundings and recognise the importance of urban greenery and biodiversity. More than a plantation drive, this was the foundation of our organisation's commitment to sustainable community development. We extend our appreciation to everyone who helped turn a storm-affected garden into a space of renewed hope.",
    stats: [
      { value: 4, label: "tulsi plants" },
      { value: 3, label: "coconut saplings" },
      { value: 2, label: "neem saplings" },
      { value: 2, label: "jasmine plants" },
    ],
    featured: false,
    alts: [
      "A volunteer planting a sapling during Friendly Faces' first tree plantation drive",
      "A newly planted sapling in the restored garden",
      "Group photo of the volunteers at the first tree plantation drive, May 2021",
    ],
  },
];

export const EVENTS: FriendlyEvent[] = RAW.map(({ alts, ...rest }) => {
  const imgs = gallery(rest.slug, alts);
  return {
    ...rest,
    dateLabel: formatDate(rest.date),
    year: Number(rest.date.slice(0, 4)),
    cover: imgs[0],
    gallery: imgs,
  };
}).sort((a, b) => (a.date < b.date ? 1 : -1));

export const EVENT_YEARS = Array.from(new Set(EVENTS.map((e) => e.year))).sort((a, b) => b - a);
export const FEATURED_EVENTS = EVENTS.filter((e) => e.featured);
export const TOTAL_EVENTS = EVENTS.length;

export function getEvent(slug: string) {
  return EVENTS.find((e) => e.slug === slug);
}

/** Related events: same category first, then nearest in time; never includes the current event. */
export function getRelatedEvents(slug: string, count = 3): FriendlyEvent[] {
  const current = getEvent(slug);
  if (!current) return [];
  const others = EVENTS.filter((e) => e.slug !== slug);
  const same = others.filter((e) => e.category === current.category);
  const rest = others.filter((e) => e.category !== current.category);
  const byProximity = (list: FriendlyEvent[]) =>
    [...list].sort((a, b) => {
      const da = Math.abs(new Date(a.date).getTime() - new Date(current.date).getTime());
      const db = Math.abs(new Date(b.date).getTime() - new Date(current.date).getTime());
      return da - db;
    });
  return [...same, ...byProximity(rest)].slice(0, count);
}

/** Prev = older event, Next = newer event in chronological order. */
export function getAdjacentEvents(slug: string): { prev?: FriendlyEvent; next?: FriendlyEvent } {
  const i = EVENTS.findIndex((e) => e.slug === slug);
  if (i === -1) return {};
  const newer = i > 0 ? EVENTS[i - 1] : undefined;
  const older = i < EVENTS.length - 1 ? EVENTS[i + 1] : undefined;
  return { next: newer, prev: older };
}

export function eventsByPlace(place: string) {
  const needle = place.toLowerCase();
  return EVENTS.filter((e) => e.location?.toLowerCase().includes(needle));
}
