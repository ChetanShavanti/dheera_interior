"use client";

import Link from "next/link";
import { MapPin, Mail, Phone, Clock, Instagram } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { openCookieSettings } from "@/lib/consent";
import { useLanguage } from "@/components/LanguageProvider";

const FOOTER_AREAS = [
  "Baner",
  "Wakad",
  "Hinjewadi",
  "Kothrud",
  "Viman Nagar",
  "Kharadi",
  "Ravet",
  "Pimpri-Chinchwad",
];

export function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] pb-24 text-[var(--color-text)] md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--color-text)]/25 bg-[var(--color-bg)] font-heading text-lg font-semibold"
              >
                D
              </span>
              <span className="font-heading text-2xl font-semibold tracking-tight">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--color-text-muted)]">
              {t.footer.blurb}
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent-text)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_CONFIG.hours}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-text-subtle)]">
              {t.footer.explore}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-text-muted)]">
              <li>
                <Link href="/services" className="hover:text-[var(--color-text)]">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[var(--color-text)]">
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link href="/walkthrough" className="hover:text-[var(--color-text)]">
                  {t.nav.walkthrough} (2BHK + Kids)
                </Link>
              </li>
              <li>
                <Link href="/estimator" className="hover:text-[var(--color-text)]">
                  {t.nav.estimator}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--color-text)]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--color-text)]">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-text-subtle)]">
              {t.footer.areas}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-[var(--color-text-muted)] lg:grid-cols-1">
              {FOOTER_AREAS.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-text-subtle)]">
              {t.footer.studioContact}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--color-text-muted)]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-text)]"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.studioAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[var(--color-accent-text)]"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="hover:text-[var(--color-text)]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[var(--color-accent-text)]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[var(--color-text)]"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram
                  className="h-4 w-4 shrink-0 text-[var(--color-accent-text)]"
                  aria-hidden="true"
                />
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-text)]"
                >
                  {SITE_CONFIG.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-text-subtle)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE_CONFIG.legalName}. Serving Pune &amp; PCMC,
            Maharashtra.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy-policy"
              className="hover:text-[var(--color-text)] underline-offset-4 hover:underline"
            >
              {t.footer.privacy}
            </Link>
            <Link
              href="/cookie-policy"
              className="hover:text-[var(--color-text)] underline-offset-4 hover:underline"
            >
              {t.footer.cookies}
            </Link>
            <button
              type="button"
              onClick={openCookieSettings}
              className="cursor-pointer hover:text-[var(--color-text)] underline-offset-4 hover:underline"
            >
              {t.footer.cookieSettings}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
