import type { MetadataRoute } from "next";
import { EVENTS } from "@/data/events";
import { absoluteUrl } from "@/data/org";

const SITE_UPDATED = new Date("2026-12-16T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: SITE_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/about"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/about/team"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/events"), lastModified: SITE_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/achievements"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl("/get-involved"), lastModified: SITE_UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/contact"), lastModified: SITE_UPDATED, changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl("/privacy"), lastModified: SITE_UPDATED, changeFrequency: "yearly", priority: 0.2 },
  ];

  const eventPages: MetadataRoute.Sitemap = EVENTS.map((event) => ({
    url: absoluteUrl(`/events/${event.slug}`),
    lastModified: new Date(`${event.date}T00:00:00.000Z`),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...staticPages, ...eventPages];
}
