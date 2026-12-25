import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#121212] pb-24 text-[#e5e5e5]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white transition hover:opacity-90"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-[var(--accent-text)] shadow-sm"
              >
                ♪
              </span>
              <span>Audiophile</span>
            </Link>
            <p className="mt-3 text-sm leading-6 text-[#b3b3b3]">
              Discover and stream live radio stations from around the world.
              Simple, fast, and built for listeners.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#9a9a9a]">
                Explore
              </p>
              <ul className="mt-3 space-y-2.5">
                <li>
                  <Link
                    href="/"
                    className="text-sm text-[#d4d4d4] transition hover:text-[var(--accent)]"
                  >
                    Radio
                  </Link>
                </li>
                <li>
                  <Link
                    href="/stream"
                    className="text-sm text-[#d4d4d4] transition hover:text-[var(--accent)]"
                  >
                    Stream
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-[1.4px] text-[#9a9a9a]">
                Legal
              </p>
              <ul className="mt-3 space-y-2.5">
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-sm text-[#d4d4d4] transition hover:text-[var(--accent)]"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-sm text-[#d4d4d4] transition hover:text-[var(--accent)]"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-sm text-[#d4d4d4] transition hover:text-[var(--accent)]"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs text-[#9a9a9a]">
            © {year} Audiophile. All rights reserved.
          </p>
          <p className="text-xs text-[#9a9a9a]">
            Made for radio lovers worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
