"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.22 4.22l1.55 1.55M18.23 18.23l1.55 1.55M2.5 12h2.2M19.3 12h2.2M4.22 19.78l1.55-1.55M18.23 5.77l1.55-1.55" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}

export default function Navbar() {
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
      setTheme(saved);
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTheme(prefersDark ? "dark" : "light");
    }
    setMounted(true);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
  }

  const themeLabel = mounted
    ? `Switch to ${theme === "dark" ? "light" : "dark"} theme`
    : "Toggle theme";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--background)]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[var(--foreground)] transition hover:opacity-90"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-[var(--accent-text)] shadow-sm"
          >
            ♪
          </span>
          <span>Audiophile</span>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-2">
          <Link
            href="/"
            className="rounded-full border border-[var(--border-subtle)] px-4 py-1.5 text-xs font-bold uppercase tracking-[1.4px] text-[var(--foreground)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-text)] hover:border-transparent"
          >
            Radio
          </Link>
          <Link
            href="/stream"
            className="rounded-full border border-[var(--border-subtle)] px-4 py-1.5 text-xs font-bold uppercase tracking-[1.4px] text-[var(--foreground)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-text)] hover:border-transparent"
          >
            Stream
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            aria-pressed={mounted ? theme === "dark" : undefined}
            title={themeLabel}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-transparent text-[var(--foreground)] shadow-sm transition hover:bg-[var(--accent)] hover:text-[var(--accent-text)] hover:border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {mounted ? (theme === "dark" ? <SunIcon /> : <MoonIcon />) : <span className="h-4 w-4 rounded-full border border-current opacity-60" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
