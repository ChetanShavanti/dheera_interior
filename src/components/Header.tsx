"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Instagram, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { useLanguage } from "@/components/LanguageProvider";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const NAV_LINKS = [
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/walkthrough", label: t.nav.walkthrough },
    { href: "/estimator", label: t.nav.estimator },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const langSwitcher = (
    <div
      role="group"
      aria-label="Choose language"
      className="inline-flex items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-0.5 text-[11px] font-semibold"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
          lang === "en"
            ? "bg-[var(--color-sage)] text-[var(--color-bg)]"
            : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("mr")}
        aria-pressed={lang === "mr"}
        className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
          lang === "mr"
            ? "bg-[var(--color-sage)] text-[var(--color-bg)]"
            : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
        }`}
      >
        मराठी
      </button>
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur-md"
          : "border-b border-transparent bg-[var(--color-bg)]"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-[var(--color-text)] focus-visible:outline-none"
          aria-label="Dheera Interiors Home"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--color-text)]/25 bg-[var(--color-surface)] font-heading text-lg font-semibold text-[var(--color-text)] transition-colors group-hover:border-[var(--color-accent)]"
          >
            D
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-2xl font-semibold tracking-tight text-[var(--color-text)]">
              Dheera
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--color-text-subtle)]">
              {t.nav.tagline}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex lg:items-center lg:gap-6"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex lg:items-center lg:gap-2.5">
          {langSwitcher}
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow Dheera on Instagram (${SITE_CONFIG.instagramHandle})`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-text)]"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[var(--color-sage)] px-4 py-2 text-sm font-medium text-[var(--color-bg)] transition-colors hover:bg-[var(--color-sage-hover)]"
          >
            {t.nav.cta}
          </Link>
        </div>

        {/* Mobile top actions: Language Switcher + Menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          {langSwitcher}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile Navigation"
          className="border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 pb-6 pt-3 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-[var(--color-border)]/70">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-base font-medium text-[var(--color-text)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-medium text-[var(--color-text)]"
          >
            <Instagram className="h-4 w-4 text-[var(--color-accent-text)]" aria-hidden="true" />
            {SITE_CONFIG.instagramHandle}
          </a>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2.5 flex w-full items-center justify-center rounded-md bg-[var(--color-sage)] px-5 py-3 text-sm font-medium text-[var(--color-bg)]"
          >
            {t.nav.cta}
          </Link>
        </nav>
      )}
    </header>
  );
}
