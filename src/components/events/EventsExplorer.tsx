"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight, Search, X } from "lucide-react";
import { EVENT_CATEGORIES, EVENT_YEARS, type EventCategory, type FriendlyEvent } from "@/data/events";

type Props = { events: FriendlyEvent[] };

export default function EventsExplorer({ events }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialCategory = searchParams.get("category") || "";
  const initialYear = searchParams.get("year") || "";
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<EventCategory | "">(
    (EVENT_CATEGORIES as string[]).includes(initialCategory) ? (initialCategory as EventCategory) : "",
  );
  const [year, setYear] = useState<number | "">(
    initialYear && EVENT_YEARS.includes(Number(initialYear)) ? Number(initialYear) : "",
  );
  const deferredQuery = useDeferredValue(query);
  const resultsRef = useRef<HTMLDivElement>(null);

  /* Keep the URL shareable: ?q=…&category=…&year=… */
  useEffect(() => {
    const qs = new URLSearchParams();
    if (deferredQuery.trim()) qs.set("q", deferredQuery.trim());
    if (category) qs.set("category", category);
    if (year) qs.set("year", String(year));
    const next = qs.toString();
    // Compare against the live address bar so canonicalisation on mount and
    // repeated state updates never cause redundant history writes.
    const current = new URLSearchParams(window.location.search).toString();
    if (next === current) return;
    router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
  }, [deferredQuery, category, year, pathname, router]);

  /* Sync controls back if the visitor uses browser back/forward with URL params */
  useEffect(() => {
    const syncFromLocation = () => {
      const params = new URLSearchParams(window.location.search);
      const urlQ = params.get("q") || "";
      const urlCat = params.get("category") || "";
      const urlYear = params.get("year") || "";
      setQuery(urlQ);
      setCategory((EVENT_CATEGORIES as string[]).includes(urlCat) ? (urlCat as EventCategory) : "");
      setYear(urlYear && EVENT_YEARS.includes(Number(urlYear)) ? Number(urlYear) : "");
    };
    window.addEventListener("popstate", syncFromLocation);
    return () => window.removeEventListener("popstate", syncFromLocation);
  }, []);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return events.filter((event) => {
      if (category && event.category !== category) return false;
      if (year && event.year !== year) return false;
      if (!q) return true;
      const haystack = [event.name, event.summary, event.description, event.location || "", event.category, event.dateLabel]
        .join(" ")
        .toLowerCase();
      const tokens = q.split(/\s+/).filter(Boolean);
      return tokens.every((token) => haystack.includes(token));
    });
  }, [events, deferredQuery, category, year]);

  const hasFilters = Boolean(query.trim() || category || year);
  const clearAll = () => {
    setQuery("");
    setCategory("");
    setYear("");
  };

  const activeSummary = [
    category ? `Category: ${category}` : "",
    year ? `Year: ${year}` : "",
    query.trim() ? `Search: “${query.trim()}”` : "",
  ]
    .filter(Boolean)
    .join(" · ");

  const gridKey = `${deferredQuery.trim().toLowerCase()}|${category}|${year}`;

  return (
    <section className="explorer" aria-labelledby="explorer-title">
      <div className="shell">
        <h2 id="explorer-title" className="sr-only">
          Filter and browse all {events.length} events
        </h2>

        <div className="explorer__bar">
          <div className="explorer__search">
            <label htmlFor="event-search" className="explorer__label">
              Search the archive
            </label>
            <div className="search-field">
              <Search aria-hidden="true" />
              <input
                id="event-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try “blood”, “Chiplun”, “fort”, “2026”…"
                autoComplete="off"
                spellCheck={false}
              />
              {query ? (
                <button type="button" className="search-field__clear" onClick={() => setQuery("")} aria-label="Clear search text">
                  <X aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="explorer__group">
            <span className="explorer__label" id="filter-category-label">
              Category
            </span>
            <div className="filter-chips" role="group" aria-labelledby="filter-category-label">
              <button
                type="button"
                className="filter-chip"
                aria-pressed={category === ""}
                onClick={() => setCategory("")}
              >
                All
              </button>
              {EVENT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className="filter-chip"
                  data-cat={cat}
                  aria-pressed={category === cat}
                  onClick={() => setCategory(category === cat ? "" : cat)}
                >
                  <i aria-hidden="true" />
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="explorer__group">
            <span className="explorer__label" id="filter-year-label">
              Year
            </span>
            <div className="filter-chips" role="group" aria-labelledby="filter-year-label">
              <button type="button" className="filter-chip" aria-pressed={year === ""} onClick={() => setYear("")}>
                All years
              </button>
              {EVENT_YEARS.map((y) => (
                <button
                  key={y}
                  type="button"
                  className="filter-chip filter-chip--year"
                  aria-pressed={year === y}
                  onClick={() => setYear(year === y ? "" : y)}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="explorer__status" aria-live="polite">
          <p>
            <strong>{filtered.length}</strong> of {events.length} events
            {activeSummary ? <span className="explorer__active"> · {activeSummary}</span> : <span> · newest first</span>}
          </p>
          {hasFilters ? (
            <button type="button" className="explorer__clear" onClick={clearAll}>
              Clear all filters
              <X aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {filtered.length > 0 ? (
          <div ref={resultsRef} className="events-grid" key={gridKey}>
            {filtered.map((event, i) => (
              <article className="event-card" key={event.slug} style={{ ["--i" as string]: i }}>
                <Link href={`/events/${event.slug}`} className="event-card__link" aria-label={`${event.name}, ${event.dateLabel} — view event`}>
                  <div className="event-card__media">
                    <Image
                      src={event.cover.src}
                      alt={event.cover.alt}
                      fill
                      sizes="(max-width: 760px) 92vw, (max-width: 1200px) 48vw, 56vw"
                      className="event-card__img"
                      priority={i < 2}
                    />
                    <span className="event-card__date">{event.dateLabel}</span>
                    <span className="event-card__arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </div>
                  <div className="event-card__meta">
                    <span className="tag" data-cat={event.category}>
                      {event.category}
                    </span>
                    {event.location ? <span className="event-card__place">{event.location}</span> : null}
                  </div>
                  <h3 className="event-card__title">{event.name}</h3>
                  <p className="event-card__summary">{event.summary}</p>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="events-empty" role="status">
            <span className="events-empty__mark" aria-hidden="true">
              0
            </span>
            <h3>
              No chapters match <em className="serif serif--orange">that</em> search.
            </h3>
            <p>
              We have {events.length} documented events between 2021 and 2026. Try a broader word, or clear the filters to
              see the full archive again.
            </p>
            <button type="button" className="btn" onClick={clearAll}>
              Clear filters
              <X aria-hidden="true" />
            </button>
          </div>
        )}

        <p className="explorer__hint">
          Looking for certificates and letters? <Link href="/achievements" className="arrow-link">See the recognition archive <ArrowUpRight aria-hidden="true" /></Link>
        </p>
      </div>
    </section>
  );
}
