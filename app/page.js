"use client";

import { useEffect, useState } from "react";
import { getPopularStations, searchStations } from "@/lib/radioBrowser";
import StationList from "@/components/StationList";
import AudioPlayer from "@/components/AudioPlayer";

const LIMIT = 20;

const SEARCH_OPTIONS = [
  { value: "name", label: "Station" },
  { value: "country", label: "Country" },
  { value: "tag", label: "Genre" },
];

export default function Home() {
  const [stations, setStations] = useState([]);
  const [currentStation, setCurrentStation] = useState(null);
  const [shouldPlay, setShouldPlay] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");
  const [searchBy, setSearchBy] = useState("name");
  const [appliedSearch, setAppliedSearch] = useState({ query: "", by: "name" });
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;

    async function loadStations() {
      try {
        setLoading(true);
        setError("");

        const offset = (page - 1) * LIMIT;
        const trimmedQuery = appliedSearch.query.trim();
        let data;

        if (trimmedQuery) {
          data = await searchStations({
            [appliedSearch.by]: trimmedQuery,
            limit: LIMIT,
            offset,
          });
        } else {
          data = await getPopularStations(LIMIT, offset);
        }

        if (!cancelled) {
          setStations(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) {
          setError("Unable to load radio stations. Please try again.");
          setStations([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadStations();
    return () => {
      cancelled = true;
    };
  }, [appliedSearch, page]);

  function handlePlay(station) {
    setCurrentStation(station);
    setShouldPlay(true);
  }

  function handleSearchSubmit(event) {
    event.preventDefault();
    setPage(1);
    setAppliedSearch({ query: query.trim(), by: searchBy });
  }

  function handleClearSearch() {
    setQuery("");
    setSearchBy("name");
    setPage(1);
    setAppliedSearch({ query: "", by: "name" });
  }

  const trimmedAppliedQuery = appliedSearch.query.trim();
  const hasSearch = trimmedAppliedQuery.length > 0;
  const searchLabel =
    SEARCH_OPTIONS.find((option) => option.value === appliedSearch.by)?.label ||
    "Station";
  const canGoNext = !loading && stations.length === LIMIT;

  return (
    <main
      className={`mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 ${
        currentStation ? "pb-28" : "pb-10"
      }`}
    >
      {/* Hero / Header Section */}
      <section aria-labelledby="page-heading" className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[1.6px] text-[var(--muted)]">
          Live Worldwide
        </p>
        <div className="mt-2 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1
              id="page-heading"
              className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl"
            >
              Discover Radio Stations
            </h1>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {hasSearch ? (
                <>
                  Results for{" "}
                  <span className="font-semibold text-[var(--foreground)]">
                    “{trimmedAppliedQuery}”
                  </span>{" "}
                  in {searchLabel.toLowerCase()}
                </>
              ) : (
                "Search by station, country, or genre and listen instantly."
              )}
            </p>
          </div>

          {/* Search */}
          <form
            onSubmit={handleSearchSubmit}
            aria-label="Search radio stations"
            className="flex w-full flex-col gap-2 sm:flex-row lg:max-w-2xl"
          >
            <label htmlFor="search-by" className="sr-only">
              Search by
            </label>
            <div className="relative sm:w-36 sm:shrink-0">
              <select
                id="search-by"
                value={searchBy}
                onChange={(e) => setSearchBy(e.target.value)}
                className="h-10 w-full appearance-none rounded-full border border-[var(--border-subtle)] bg-[var(--background)] px-4 pr-9 text-sm font-medium text-[var(--foreground)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              >
                {SEARCH_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[var(--muted)]"
              >
                ▼
              </span>
            </div>

            <label htmlFor="station-search" className="sr-only">
              Search stations
            </label>
            <div className="relative min-w-0 flex-1">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </span>
              <input
                id="station-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  searchBy === "country"
                    ? "Search country..."
                    : searchBy === "tag"
                      ? "Search genre..."
                      : "Search stations..."
                }
                className="h-10 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--background)] py-2 pl-10 pr-4 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)]/70 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] px-5 text-xs font-bold uppercase tracking-[1.4px] text-[var(--accent-text)] shadow-sm transition hover:brightness-110"
              >
                Search
              </button>
              {hasSearch && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] px-4 text-xs font-bold uppercase tracking-[1.4px] text-[var(--foreground)] transition hover:bg-[var(--foreground)] hover:text-[var(--background)]"
                >
                  Clear
                </button>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* Station Grid Section */}
      <section aria-label="Radio stations" aria-busy={loading}>
        {loading && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                aria-hidden="true"
                className="h-36 animate-pulse rounded-lg bg-[var(--surface)]/40"
              />
            ))}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="rounded-lg border border-[#f3727f]/40 bg-[#f3727f]/10 p-4 text-sm font-medium text-[#f3727f]"
          >
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <StationList
              stations={stations}
              onPlay={handlePlay}
              currentStation={currentStation}
            />

            {/* Pagination */}
            <nav
              aria-label="Pagination"
              className="mt-8 flex flex-col items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--background)] px-4 py-3 sm:flex-row"
            >
              <p className="text-sm text-[var(--muted)]">
                Page <span className="font-semibold text-[var(--foreground)]">{page}</span>
                <span className="mx-2 text-[var(--border-subtle)]">•</span>
                {stations.length} station{stations.length === 1 ? "" : "s"}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1 || loading}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-[var(--border-subtle)] px-4 text-xs font-bold uppercase tracking-[1.2px] text-[var(--foreground)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-text)] hover:border-transparent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[var(--foreground)]"
                >
                  Prev
                </button>

                <div className="flex min-w-[2.5rem] items-center justify-center rounded-full bg-[var(--accent)] px-3 py-2 text-xs font-bold text-[var(--accent-text)] shadow-sm">
                  {page}
                </div>

                <button
                  type="button"
                  onClick={() => setPage((p) => p + 1)}
                  disabled={!canGoNext}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-[var(--border-subtle)] px-4 text-xs font-bold uppercase tracking-[1.2px] text-[var(--foreground)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-text)] hover:border-transparent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[var(--foreground)]"
                >
                  Next
                </button>
              </div>
            </nav>
          </>
        )}
      </section>

      {/* Fixed Bottom Audio Player */}
      <AudioPlayer
        station={currentStation}
        shouldPlay={shouldPlay}
        onPlayHandled={() => setShouldPlay(false)}
      />
    </main>
  );
}
