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

const seoIntro = (
  <>
    <section
      aria-labelledby="about-heading"
      className="mb-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--background)] p-6 shadow-[var(--shadow-medium)] sm:p-8"
    >
      <h2
        id="about-heading"
        className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl mb-6"
      >
        Online Radio — Free Online Music Streaming for Everyone
      </h2>

      <p className="text-sm leading-7 text-[var(--muted)] mb-6">
        Welcome to Audiophile, your premier destination for{" "}
        <strong className="text-[var(--foreground)]">online radio</strong> and{" "}
        <strong className="text-[var(--foreground)]">free online music</strong>
        streaming. Whether you are searching for{" "}
        <strong className="text-[var(--foreground)]">online radio free</strong>
        stations or want to explore{" "}
        <strong className="text-[var(--foreground)]">music streaming free</strong>
        across every genre imaginable, our platform puts thousands of live
        stations at your fingertips. No registration, no downloads, and no
        subscriptions — just instant access to the best{" "}
        <strong className="text-[var(--foreground)]">free music</strong> from
        around the world.
      </p>
    </section>
  </>
);

const seoBody = (
  <>
    <h3 className="text-lg font-bold tracking-tight text-[var(--foreground)] mb-3">
      What Is Online Radio?
    </h3>
    <p className="text-sm leading-7 text-[var(--muted)] mb-6">
      Online radio is the modern evolution of traditional broadcasting. Instead
      of relying on AM or FM signals, online radio stations stream audio over
      the internet, which means you can tune in from anywhere with a web
      browser. Audiophile aggregates popular internet radio stations so you can
      discover new music, catch global news, and enjoy talk shows without
      installing any app. It is the simplest way to enjoy{" "}
      <em className="text-[var(--foreground)]">online radio free</em> on your
      desktop, tablet, or mobile device.
    </p>

    <h3 className="text-lg font-bold tracking-tight text-[var(--foreground)] mb-3">
      Free Online Music for Every Mood
    </h3>
    <p className="text-sm leading-7 text-[var(--muted)] mb-6">
      Our catalog is built around <strong className="text-[var(--foreground)]">free online music</strong>
      that fits every moment of your day. Whether you need upbeat energy for a
      workout, calming melodies for focus, or nostalgic hits for a road trip,
      Audiophile delivers. Because all streams are available as{" "}
      <strong className="text-[var(--foreground)]">music streaming free</strong>,
      you can explore new artists and genres without paying a single penny. The
      platform is designed so that discovering your next favorite station takes
      just one click.
    </p>

    <h3 className="text-lg font-bold tracking-tight text-[var(--foreground)] mb-3">
      Explore Free Music by Genre
    </h3>
    <p className="text-sm leading-7 text-[var(--muted)] mb-6">
      Audiophile organizes stations so you can jump straight into the kind of{" "}
      <strong className="text-[var(--foreground)]">free music</strong> you
      love. From smooth improvisation to high-energy dance beats, our genre
      categories cover the most popular sounds worldwide:
    </p>

    <ul className="space-y-2 mb-6 text-sm leading-6 text-[var(--muted)] list-disc pl-6">
      <li>
        <strong className="text-[var(--foreground)]">Free music jazz:</strong>
        Relax with smooth saxophone solos, swinging rhythms, and classic vocal
        performances from legendary jazz clubs and modern fusion stations.
      </li>
      <li>
        <strong className="text-[var(--foreground)]">Free music country:</strong>
        Enjoy heartfelt storytelling, acoustic guitars, and timeless
        honky-tonk tunes from country stations across the globe.
      </li>
      <li>
        <strong className="text-[var(--foreground)]">Free music EDM:</strong>
        Feel the pulse of electronic dance music with pulsing synths,
        festival anthems, and non-stop club mixes perfect for energy and
        focus.
      </li>
      <li>
        <strong className="text-[var(--foreground)]">Free music rock:</strong>
        Crank up the volume with classic rock riffs, alternative anthems,
        punk energy, and hard-hitting metal from dedicated rock stations.
      </li>
      <li>
        <strong className="text-[var(--foreground)]">Free music pop:</strong>
        Stay current with chart-topping hits, catchy melodies, and the
        biggest pop stars from every decade, streaming free around the clock.
      </li>
    </ul>

    <h3 className="text-lg font-bold tracking-tight text-[var(--foreground)] mb-3">
      Global Free Online Music — France, India, and Beyond
    </h3>
    <p className="text-sm leading-7 text-[var(--muted)] mb-6">
      Music has no borders, and neither does Audiophile. Our directory features
      stations from dozens of countries, making it easy to explore{" "}
      <strong className="text-[var(--foreground)]">free music france</strong>
      with its rich chanson and electronic heritage, or tune into{" "}
      <strong className="text-[var(--foreground)]">free music india</strong>
      for Bollywood soundtracks, classical ragas, and contemporary pop. Wherever
      you are in the world, our global lineup brings international cultures
      straight to your speakers through high-quality internet radio streams.
    </p>

    <h3 className="text-lg font-bold tracking-tight text-[var(--foreground)] mb-3">
      Why Choose Audiophile for Music Streaming Free?
    </h3>
    <p className="text-sm leading-7 text-[var(--muted)] mb-6">
      Unlike locked-down streaming apps that require monthly subscriptions,
      Audiophile is built for open access. Our key advantages include:
    </p>

    <ul className="space-y-2 mb-6 text-sm leading-6 text-[var(--muted)] list-disc pl-6">
      <li>
        Instant <strong className="text-[var(--foreground)]">online radio
        free</strong> playback with no account required.
      </li>
      <li>
        A fixed bottom player so your music keeps playing while you browse
        more stations.
      </li>
      <li>
        Search stations by name, country, or genre to find exactly what you
        want.
      </li>
      <li>
        Responsive design that works flawlessly on desktop, tablet, and
        mobile browsers.
      </li>
      <li>
        Curated genre categories including jazz, country, rock, pop, EDM,
        and international stations.
      </li>
    </ul>

    <h3 className="text-lg font-bold tracking-tight text-[var(--foreground)] mb-3">
      How to Start Listening to Free Online Music
    </h3>
    <ol className="space-y-2 mb-6 text-sm leading-6 text-[var(--muted)] list-decimal pl-6">
      <li>
        Browse the station grid or use the search bar to find a station.
      </li>
      <li>
        Click the play button on any station card.
      </li>
      <li>
        The Audiophile player appears at the bottom of your screen — no
        scrolling required.
      </li>
      <li>
        Adjust volume, mute, or switch stations anytime while continuing to
        browse.
      </li>
    </ol>

    <h3 className="text-lg font-bold tracking-tight text-[var(--foreground)] mb-3">
      Frequently Asked Questions
    </h3>

    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-bold text-[var(--foreground)] mb-1">
          Is Audiophile really free online music?
        </h4>
        <p className="text-sm text-[var(--muted)]">
          Yes. All stations on Audiophile are available as{" "}
          <strong className="text-[var(--foreground)]">music streaming free</strong>.
          There are no subscription fees or hidden charges to listen.
        </p>
      </div>
      <div>
        <h4 className="text-sm font-bold text-[var(--foreground)] mb-1">
          Can I listen to online radio free on mobile?
        </h4>
        <p className="text-sm text-[var(--muted)]">
          Absolutely. Audiophile works directly in your mobile browser, so you
          can stream free online music on iOS and Android without downloading
          an app.
        </p>
      </div>
      <div>
        <h4 className="text-sm font-bold text-[var(--foreground)] mb-1">
          What genres are available?
        </h4>
        <p className="text-sm text-[var(--muted)]">
          You can explore free music jazz, free music country, free music rock,
          free music pop, free music EDM, and international stations including
          free music france and free music india.
        </p>
      </div>
      <div>
        <h4 className="text-sm font-bold text-[var(--foreground)] mb-1">
          Do I need to create an account?
        </h4>
        <p className="text-sm text-[var(--muted)]">
          No registration is required. Just open the site, pick a station, and
          start listening to online radio immediately.
        </p>
      </div>
    </div>
  </>
);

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
      <section aria-labelledby="page-heading" className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[1.6px] text-[var(--muted)]">
          Live Worldwide
        </p>
        <div className="mt-2 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1
              id="page-heading"
              className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl"
            >
              Online Radio — Free Online Music Streaming
            </h1>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Search by station, country, or genre and listen instantly.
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

      {/* SEO Intro (kept at top) */}
      {seoIntro}

      {/* Station Grid Section */}
      <section aria-label="Radio stations" aria-busy={loading} className="mt-10">
        <h2 className="sr-only">Radio Stations</h2>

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

      {/* SEO Body (below channel list) */}
      <section className="mt-12 rounded-xl border border-[var(--border-subtle)] bg-[var(--background)] p-6 shadow-[var(--shadow-medium)] sm:p-8">
        {seoBody}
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
