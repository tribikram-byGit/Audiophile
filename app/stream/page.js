import Link from "next/link";

export const metadata = {
  title: "Stream — Audiophile",
  description: "Music streaming is coming soon to Audiophile.",
};

export default function Stream() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-md text-center">
        <p className="text-xs font-bold uppercase tracking-[1.6px] text-[var(--muted)]">
          Coming Soon
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Music streaming is on the way
        </h1>
        <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
          We&apos;re building a new streaming experience. In the meantime, explore live
          radio stations from around the world.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-2.5 text-xs font-bold uppercase tracking-[1.4px] text-[var(--accent-text)] shadow-[var(--shadow-medium)] transition hover:brightness-110"
        >
          Browse Radio Stations
        </Link>
      </div>
    </main>
  );
}
