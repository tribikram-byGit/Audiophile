import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 flex-col items-center justify-center px-4 py-20 sm:px-6 lg:px-8 text-center">
      <div className="flex flex-col items-center gap-4">
        <span
          aria-hidden="true"
          className="text-9xl font-bold text-[#1ed760] tracking-tighter"
        >
          404
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-[#e5e5e5] sm:text-4xl">
          Station not found
        </h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-[#b3b3b3]">
          We couldn&rsquo;t find the page you&rsquo;re looking for. It may have moved
          or been removed.
        </p>
      </div>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-[#1ed760] px-8 py-3 text-xs font-bold uppercase tracking-[1.6px] text-[#121212] shadow-[0_8px_16px_rgba(0,0,0,0.5)] transition hover:brightness-110"
        >
          Browse Radio
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full border border-[#4d4d4d] px-8 py-3 text-xs font-bold uppercase tracking-[1.6px] text-[#e5e5e5] transition hover:bg-[#1f1f1f]"
        >
          Contact Us
        </Link>
      </div>
    </main>
  );
}
