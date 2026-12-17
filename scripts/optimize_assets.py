"""
Friendly Faces - asset optimization pipeline.

Reads the untouched originals in Assets/ and writes web-ready WebP derivatives to
public/assets/. Originals are never modified. Re-run with: npm run optimize:assets
"""
from __future__ import annotations

import json
import shutil
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "Assets"
PUBLIC = ROOT / "public" / "assets"
EVENTS_SRC = SRC / "Images" / "Events"
ACH_SRC = SRC / "Achievements"
MANIFEST: list[dict] = []


def to_rgb(im: Image.Image) -> Image.Image:
    im = ImageOps.exif_transpose(im)
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[-1])
        return bg
    return im.convert("RGB")


def trim_uniform_borders(im: Image.Image, tol: int = 22) -> Image.Image:
    """Trim letterbox / white borders only when all four corners are uniform black or white."""
    w, h = im.size
    corners = [im.getpixel((2, 2)), im.getpixel((w - 3, 2)), im.getpixel((2, h - 3)), im.getpixel((w - 3, h - 3))]
    is_dark = all(max(c) < 22 for c in corners)
    is_light = all(min(c) > 234 for c in corners)
    if not (is_dark or is_light):
        return im
    ref = (0, 0, 0) if is_dark else (255, 255, 255)
    diff = ImageChops.difference(im, Image.new("RGB", im.size, ref)).convert("L").point(lambda p: 255 if p > tol else 0)
    bbox = diff.getbbox()
    if not bbox:
        return im
    pad = 6
    left, top, right, bottom = bbox
    left = max(0, left - pad); top = max(0, top - pad); right = min(w, right + pad); bottom = min(h, bottom + pad)
    removed = 1 - (((right - left) * (bottom - top)) / (w * h))
    if removed < 0.03 or removed > 0.45:
        return im
    return im.crop((left, top, right, bottom))


def export_webp(im: Image.Image, out: Path, max_dim: int = 1800, quality: int = 82) -> dict:
    out.parent.mkdir(parents=True, exist_ok=True)
    im = im.copy()
    im.thumbnail((max_dim, max_dim), Image.LANCZOS)
    im.save(out, "WEBP", quality=quality, method=6)
    info = {"src": out.relative_to(ROOT / "public").as_posix(), "w": im.width, "h": im.height, "kb": out.stat().st_size // 1024}
    MANIFEST.append(info)
    print(f"{info['src']:<68} {im.width}x{im.height} {info['kb']}KB")
    return info


# ---------------------------------------------------------------------------
# 1. Logo (exact original copy)
# ---------------------------------------------------------------------------
logo_out = PUBLIC / "logo" / "friendly-faces-logo.svg"
logo_out.parent.mkdir(parents=True, exist_ok=True)
shutil.copyfile(SRC / "Images" / "Logo" / "friendly-faces-logo.svg", logo_out)

# ---------------------------------------------------------------------------
# 2. Events (curated order: index 01 is the cover photograph)
# ---------------------------------------------------------------------------
EVENTS: dict[str, list[str]] = {
    "tree-plantation-drive": [
        "Tree Plantation Drive/17972976472387762.jpg",
        "Tree Plantation Drive/18227316127025201.jpg",
        "Tree Plantation Drive/17856394871549671.jpg",
    ],
    "1st-blood-donation-camp": [
        "1st Blood Donation Camp/7b7432b7-9b15-4804-b68e-ee2d7ac2e86b-cleaned.png",
        "1st Blood Donation Camp/25ad9f9f-ac0a-443f-8c55-707c56457b37-cleaned.png",
        "1st Blood Donation Camp/donot.png",
    ],
    "chiplun-flood-relief-camp": [
        "Chiplun Flood Relief Camp/Screenshot 2026-12-16 125802.png",
        "Chiplun Flood Relief Camp/Screenshot 2026-12-16 125904.png",
        "Chiplun Flood Relief Camp/Screenshot 2026-12-16 125921.png",
        "Chiplun Flood Relief Camp/Screenshot 2026-12-16 125948.png",
        "Chiplun Flood Relief Camp/Screenshot 2026-12-16 125817.png",
        "Chiplun Flood Relief Camp/Screenshot 2026-12-16 120707.jpg",
    ],
    "navratri-social-outreach": [
        "Navratri Social Outreach/17910680228133339.jpg",
        "Navratri Social Outreach/18235393288079922.jpg",
        "Navratri Social Outreach/17940951301617317.jpg",
    ],
    "corona-tribute": [
        "Corona Tribute/WhatsApp Image 2026-12-16 at 12.28.08 PM.jpeg",
        "Corona Tribute/WhatsApp Image 2026-12-16 at 12.33.05 PM.jpeg",
        "Corona Tribute/WhatsApp Image 2026-12-16 at 12.28.07 PM (1).jpeg",
        "Corona Tribute/WhatsApp Image 2026-12-16 at 12.28.07 PM.jpeg",
    ],
    "old-age-home-visit": [
        "Old Age Home Visit/18113663881256117.jpg",
        "Old Age Home Visit/17908416950217529.jpg",
        "Old Age Home Visit/17929621045752789.jpg",
        "Old Age Home Visit/17900977262473919.webp",
    ],
    "2nd-blood-donation-camp": [
        "2nd Blood Donation Camp/17930333648362719.webp",
        "2nd Blood Donation Camp/17974218349563065.webp",
        "2nd Blood Donation Camp/18009322690430801.webp",
        "2nd Blood Donation Camp/17873262854720534.webp",
    ],
    "thane-station-cleanliness-drive": [
        "Thane station Cleanliness drive/IMG-20220424-WA0024.jpg",
    ],
    "3rd-blood-donation-camp": [
        "3rd Blood Donation Camp/IMG-20220710-WA0023.jpg",
        "3rd Blood Donation Camp/18043889602468673.jpg",
        "3rd Blood Donation Camp/18003336823897950.jpg",
        "3rd Blood Donation Camp/IMG-20220710-WA0010.jpg",
        "3rd Blood Donation Camp/IMG-20220710-WA0012.jpg",
    ],
    "isha-eye-checkup": [
        "Isha Eye Checkup/WhatsApp Image 2026-12-16 at 12.30.00 PM.jpeg",
        "Isha Eye Checkup/WhatsApp Image 2026-12-16 at 12.30.01 PM (2).jpeg",
        "Isha Eye Checkup/WhatsApp Image 2026-12-16 at 12.30.01 PM.jpeg",
        "Isha Eye Checkup/WhatsApp Image 2026-12-16 at 12.30.01 PM (1).jpeg",
        "Isha Eye Checkup/WhatsApp Image 2026-12-16 at 12.30.02 PM.jpeg",
    ],
    "dashavatar-2025": [
        "Dashavatar 2025/WhatsApp Image 2026-12-16 at 1.18.44 PM.jpeg",
        "Dashavatar 2025/WhatsApp Image 2026-12-16 at 1.18.00 PM (1).jpeg",
        "Dashavatar 2025/WhatsApp Image 2026-12-16 at 1.18.00 PM.jpeg",
        "Dashavatar 2025/WhatsApp Image 2026-12-16 at 1.19.00 PM.jpeg",
        "Dashavatar 2025/WhatsApp Image 2026-12-16 at 1.17.59 PM.jpeg",
    ],
    "shiv-janmotsav": [
        "Shiv Janmotsav/WhatsApp Image 2026-12-16 at 1.24.37 PM (1).jpeg",
        "Shiv Janmotsav/WhatsApp Image 2026-12-16 at 1.23.56 PM.jpeg",
        "Shiv Janmotsav/WhatsApp Image 2026-12-16 at 1.24.37 PM.jpeg",
        "Shiv Janmotsav/WhatsApp Image 2026-12-16 at 1.26.23 PM.jpeg",
        "Shiv Janmotsav/WhatsApp Image 2026-12-16 at 1.26.24 PM.jpeg",
    ],
    "save-sgnp": [
        "Save sgnp/WhatsApp Image 2026-12-16 at 1.49.41 PM (1).jpeg",
        "Save sgnp/WhatsApp Image 2026-12-16 at 1.51.24 PM.jpeg",
        "Save sgnp/WhatsApp Image 2026-12-16 at 1.49.41 PM.jpeg",
        "Save sgnp/WhatsApp Image 2026-12-16 at 1.49.40 PM.jpeg",
        "Save sgnp/WhatsApp Image 2026-12-16 at 1.49.40 PM (1).jpeg",
    ],
    "raigad-killa-mahotsva": [
        "Raigad Killa Mahotsva/WhatsApp Image 2026-12-16 at 1.40.32 PM.jpeg",
        "Raigad Killa Mahotsva/WhatsApp Image 2026-12-16 at 1.41.14 PM.jpeg",
        "Raigad Killa Mahotsva/WhatsApp Image 2026-12-16 at PM.jpeg",
    ],
    "dashavatar-2026": [
        "Dashavatar 2026/WhatsApp Image 2026-12-16 at 1.34.32 PM (2).jpeg",
        "Dashavatar 2026/WhatsApp Image 2026-12-16 at 1.34.32 PM.jpeg",
        "Dashavatar 2026/WhatsApp Image 2026-12-16 at 1.34.32 PM (1).jpeg",
        "Dashavatar 2026/WhatsApp Image 2026-12-16 at 1.36.46 PM.jpeg",
        "Dashavatar 2026/WhatsApp Image 2026-12-16 at 1.36.45 PM.jpeg",
        "Dashavatar 2026/WhatsApp Image 2026-12-16 at 1.36.45 PM (1).jpeg",
    ],
}

print("\nEVENTS")
for slug, files in EVENTS.items():
    for i, rel in enumerate(files, start=1):
        p = EVENTS_SRC / rel
        im = to_rgb(Image.open(p))
        im = trim_uniform_borders(im)
        export_webp(im, PUBLIC / "events" / slug / f"{i:02d}.webp", max_dim=1800, quality=82)

# ---------------------------------------------------------------------------
# 3. Achievements
# ---------------------------------------------------------------------------
print("\nACHIEVEMENTS")
ach_dir = PUBLIC / "achievements"
ach_dir.mkdir(parents=True, exist_ok=True)

# 3a. Wamanrao Oka Raktapedhi thank-you letter (18 July 2021) - redact personal cell number
im = to_rgb(Image.open(ACH_SRC / "Blood Donation" / "69c46e75-9208-4c11-8225-e939718b473f.webp"))
d = ImageDraw.Draw(im)
d.rounded_rectangle((40, im.height - 44, 390, im.height - 10), radius=5, fill=(36, 40, 34))
export_webp(im, ach_dir / "wamanrao-thank-you-letter-2021.webp", max_dim=1400, quality=88)

# 3b. Certificate of Appreciation (2026)
im = to_rgb(Image.open(ACH_SRC / "Blood Donation" / "WhatsApp Image 2026-12-16 at 11.49.38 AM.jpeg"))
export_webp(im, ach_dir / "wamanrao-certificate-2026.webp", max_dim=1800, quality=84)

# 3c. Thane Vaibhav newspaper clipping (13 July 2022) - gentle 2x upscale for display
im = to_rgb(Image.open(ACH_SRC / "Newspaper" / "Thane Vaibhav.png"))
im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.2, percent=70, threshold=2))
export_webp(im, ach_dir / "thane-vaibhav-july-2022.webp", max_dim=1400, quality=90)

# 3d. Sainath Seva Samiti felicitation (21 December 2023)
im = to_rgb(Image.open(ACH_SRC / "Sainath Seva Samithi" / "17874030932547274.webp")).rotate(90, expand=True)
# Keep only the letter half (right side after rotation), upright.
letter = im.crop((880, 0, im.width, im.height))
# Redact the letterhead contact strip (phone / email) for privacy.
ld = ImageDraw.Draw(letter)
ld.rectangle((0, 132, letter.width, 176), fill=(252, 249, 245))
ld.rectangle((0, 194, 185, 232), fill=(252, 249, 245))
export_webp(letter, ach_dir / "sainath-letter-2023.webp", max_dim=1500, quality=86)

im = to_rgb(Image.open(ACH_SRC / "Sainath Seva Samithi" / "18023032213893349.jpg"))
export_webp(im, ach_dir / "sainath-memento-2023.webp", max_dim=1500, quality=84)

im = to_rgb(Image.open(ACH_SRC / "Sainath Seva Samithi" / "17921970905816021.jpg"))
export_webp(im, ach_dir / "sainath-felicitation-2023.webp", max_dim=1600, quality=84)

im = to_rgb(Image.open(ACH_SRC / "Sainath Seva Samithi" / "18023096155449392.jpg"))
export_webp(im, ach_dir / "sainath-group-2023.webp", max_dim=1400, quality=84)

# 3e. Community felicitation moments
im = to_rgb(Image.open(ACH_SRC / "BJP" / "17910501626887745.jpg"))
export_webp(im, ach_dir / "community-felicitation-2024.webp", max_dim=1600, quality=84)

im = to_rgb(Image.open(ACH_SRC / "Sandeep" / "17927987154111250.webp"))
export_webp(im, ach_dir / "community-felicitation-sandeep.webp", max_dim=1600, quality=84)

(ROOT / "docs" / "research" / "optimized-manifest.json").write_text(json.dumps(MANIFEST, indent=2), encoding="utf-8")
print(f"\nDone. {len(MANIFEST)} derivatives written to public/assets.")
