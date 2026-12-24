"use client";

function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
      <path d="M8 5.5v13l11-6.5L8 5.5Z" />
    </svg>
  );
}

export default function StationCard({ station, onPlay, isActive = false }) {
  const {
    name,
    favicon,
    country,
    language,
    codec,
    bitrate,
    tags,
    url_resolved,
    url,
  } = station;

  const streamUrl = url_resolved || url;
  const stationName = name || "Unknown Station";

  return (
    <article
      className={`group flex flex-col justify-between gap-4 rounded-lg p-4 transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--surface-hover)] hover:shadow-[var(--shadow-medium)] ${
        isActive
          ? "bg-[var(--surface-elevated)] ring-2 ring-[var(--accent)]"
          : "bg-[var(--surface)]"
      }`}
    >
      <div className="flex items-start gap-3.5">
        {/* Station Logo */}
        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md bg-black/10 shadow-sm">
          {favicon ? (
            <img
              src={favicon}
              alt={`${stationName} radio station logo`}
              loading="lazy"
              className="h-full w-full object-contain p-1"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <span aria-hidden="true" className="text-2xl text-white/90">
              📻
            </span>
          )}
        </div>

        {/* Station Info */}
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-bold text-white">
            {stationName}
          </h3>
          <p className="truncate text-sm text-white/75">
            {country || "International"}
          </p>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-white/70">
            {language && <span className="truncate capitalize">{language}</span>}
            {codec && <span className="uppercase">{codec}</span>}
            {bitrate > 0 && <span>{bitrate} kbps</span>}
          </div>
        </div>
      </div>

      {/* Footer: Tags + Play Button */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="flex min-w-0 flex-wrap gap-1.5">
          {tags &&
            tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean)
              .slice(0, 2)
              .map((tag) => (
                <span
                  key={tag}
                  className="max-w-[120px] truncate rounded-full bg-black/15 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-white/90"
                >
                  {tag}
                </span>
              ))}
        </div>

        <button
          type="button"
          onClick={() => onPlay(station)}
          disabled={!streamUrl}
          aria-label={`Play ${stationName}`}
          aria-pressed={isActive}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-text)] shadow-[var(--shadow-medium)] transition hover:scale-105 hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <PlayIcon />
        </button>
      </div>
    </article>
  );
}
