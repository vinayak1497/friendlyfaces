// Generates inline logo path data, icon-only mark, favicons and OG cards from the original SVG.
// Run: node scripts/make_brand_assets.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const src = fs.readFileSync(path.join(root, "Assets/Images/Logo/friendly-faces-logo.svg"), "utf8");

function group(id) {
  const m = src.match(new RegExp(`<g id="${id}"[^>]*>([\\s\\S]*?)</g>`));
  if (!m) throw new Error(`group ${id} missing`);
  return m[1].trim();
}
const green = [...group("green").matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
const orange = {
  circle: group("orange").match(/<circle cx="([^"]+)" cy="([^"]+)" r="([^"]+)"/).slice(1),
  path: group("orange").match(/<path d="([^"]+)"/)[1],
};
const lime = {
  circle: group("lime").match(/<circle cx="([^"]+)" cy="([^"]+)" r="([^"]+)"/).slice(1),
  path: group("lime").match(/<path d="([^"]+)"/)[1],
};
const wordmark = [...group("wordmark").matchAll(/<path transform="([^"]+)" d="([^"]+)"/g)].map((m) => ({
  transform: m[1],
  d: m[2],
}));
if (wordmark.length !== 13) throw new Error("expected 13 wordmark glyphs, got " + wordmark.length);

const data = `// AUTO-GENERATED from Assets/Images/Logo/friendly-faces-logo.svg by scripts/make_brand_assets.mjs
// Do not edit by hand. Geometry and colours are taken verbatim from the original logo.
export const LOGO_COLORS = { green: "#5ed72d", orange: "#f6642d", lime: "#e0fe33", wordmark: "#e6d95d" } as const;
export const GREEN_PATHS = ${JSON.stringify(green, null, 2)} as const;
export const ORANGE_CIRCLE = ${JSON.stringify(orange.circle)} as const;
export const ORANGE_PATH = ${JSON.stringify(orange.path)} as const;
export const LIME_CIRCLE = ${JSON.stringify(lime.circle)} as const;
export const LIME_PATH = ${JSON.stringify(lime.path)} as const;
export const WORDMARK_PATHS = ${JSON.stringify(wordmark, null, 2)} as const;
`;
fs.mkdirSync(path.join(root, "src/data"), { recursive: true });
fs.writeFileSync(path.join(root, "src/data/logoPaths.ts"), data, "utf8");

// Icon-only mark (exact icon groups cropped above the wordmark)
const markInner = `<g id="green" fill="#5ed72d">${green.map((d) => `<path d="${d}"/>`).join("")}</g>
<g id="orange" fill="#f6642d"><circle cx="${orange.circle[0]}" cy="${orange.circle[1]}" r="${orange.circle[2]}"/><path d="${orange.path}"/></g>
<g id="lime" fill="#e0fe33"><circle cx="${lime.circle[0]}" cy="${lime.circle[1]}" r="${lime.circle[2]}"/><path d="${lime.path}"/></g>`;
const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="58 34 374 362" shape-rendering="geometricPrecision">${markInner}</svg>`;
fs.mkdirSync(path.join(root, "public/assets/logo"), { recursive: true });
fs.writeFileSync(path.join(root, "public/assets/logo/friendly-faces-mark.svg"), markSvg, "utf8");

// Favicons from the original mark on a charcoal tile
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
<rect width="512" height="512" rx="112" fill="#1F221D"/>
<g transform="translate(62 70) scale(1.04)">${markInner}</g></svg>`;
fs.mkdirSync(path.join(root, "src/app"), { recursive: true });
await sharp(Buffer.from(iconSvg)).resize(512, 512).png().toFile(path.join(root, "src/app/icon.png"));
await sharp(Buffer.from(iconSvg)).resize(180, 180).png().toFile(path.join(root, "src/app/apple-icon.png"));

// Open Graph cards
fs.mkdirSync(path.join(root, "public/og"), { recursive: true });
const ogMark = `<g transform="translate(72 170) scale(0.62)">${markInner}</g>`;
function ogSvg({ bg, ink, accent, kicker, title, lines, stripe }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${bg}"/>
  <circle cx="1080" cy="80" r="260" fill="${accent}" opacity="0.9"/>
  <circle cx="1080" cy="80" r="150" fill="${bg}"/>
  <rect x="0" y="590" width="1200" height="40" fill="${stripe}"/>
  ${ogMark}
  <text x="420" y="205" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="700" letter-spacing="5" fill="${ink}">${kicker}</text>
  ${lines
    .map(
      (l, i) =>
        `<text x="416" y="${300 + i * 96}" font-family="Arial, Helvetica, sans-serif" font-size="88" font-weight="700" letter-spacing="-4" fill="${ink}">${l}</text>`,
    )
    .join("")}
  <text x="420" y="540" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="${ink}" opacity="0.78">${title}</text>
  <text x="72" y="560" font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" letter-spacing="4" fill="${ink}">FRIENDLY FACES · THANE</text>
  </svg>`;
}
const cards = [
  ["home.jpg", { bg: "#5ED72D", ink: "#1F221D", accent: "#F6642D", stripe: "#1F221D", kicker: "EVERY FACE DESERVES", title: "Youth-led community action in Thane, Maharashtra.", lines: ["A REASON", "TO SMILE."] }],
  ["events.jpg", { bg: "#F8FAF5", ink: "#1F221D", accent: "#5ED72D", stripe: "#F6642D", kicker: "OUR WORK · 2021—2026", title: "15 documented initiatives across Thane, Chiplun, Khed and Raigad.", lines: ["OUR WORK,", "ON RECORD."] }],
  ["achievements.jpg", { bg: "#1F221D", ink: "#F8FAF5", accent: "#E0FE33", stripe: "#5ED72D", kicker: "RECOGNITION", title: "Letters, coverage and felicitations — shown as they are.", lines: ["PROOF OF", "SHOWING UP."] }],
];
for (const [name, cfg] of cards) {
  await sharp(Buffer.from(ogSvg(cfg))).jpeg({ quality: 88 }).toFile(path.join(root, "public/og", name));
}
console.log("Brand assets generated:", words(wordmark.length), "wordmark glyphs;", fs.readdirSync(path.join(root, "public/og")));
function words(n) { return n; }
