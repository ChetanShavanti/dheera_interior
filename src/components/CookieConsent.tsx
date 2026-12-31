"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Script from "next/script";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import {
  getStoredConsent,
  saveConsent,
  OPEN_COOKIE_SETTINGS_EVENT,
  type ConsentState,
} from "@/lib/consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [personalizationEnabled, setPersonalizationEnabled] = useState(true);
  const [activeConsent, setActiveConsent] = useState<ConsentState | null>(null);

  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

  useEffect(() => {
    const stored = getStoredConsent();
    if (stored) {
      setActiveConsent(stored);
      setAnalyticsEnabled(stored.analytics);
      setPersonalizationEnabled(stored.personalization);
    } else {
      setVisible(true);
    }

    const handleOpen = () => {
      const latest = getStoredConsent();
      if (latest) {
        setAnalyticsEnabled(latest.analytics);
        setPersonalizationEnabled(latest.personalization);
      }
      setShowPrefs(true);
      setVisible(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
    return () =>
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
  }, []);

  const applyConsent = (analytics: boolean, personalization: boolean) => {
    const saved = saveConsent({ analytics, personalization });
    setActiveConsent(saved);
    setAnalyticsEnabled(analytics);
    setPersonalizationEnabled(personalization);
    setShowPrefs(false);
    setVisible(false);
  };

  return (
    <>
      {/* Analytics scripts remain strictly blocked until explicit DPDP consent */}
      {activeConsent?.analytics && gaMeasurementId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="dheera-gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaMeasurementId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {visible && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-banner-title"
          className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-2xl rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg)] p-5 shadow-[0_12px_40px_rgba(31,30,28,0.14)] md:inset-x-auto md:bottom-5 md:left-5 md:max-w-lg"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-[var(--color-sage)]"
                aria-hidden="true"
              />
              <h2
                id="cookie-banner-title"
                className="font-sans text-sm font-semibold text-[var(--color-text)]"
              >
                Your Privacy &amp; Cookie Choices (DPDP Act)
              </h2>
            </div>
            {activeConsent && (
              <button
                type="button"
                onClick={() => setVisible(false)}
                aria-label="Close cookie preferences"
                className="cursor-pointer rounded p-1 text-[var(--color-text-subtle)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
            Dheera uses strictly first-party storage for essential site
            operation. Optional analytics stay off unless you consent. Read our{" "}
            <Link
              href="/cookie-policy"
              className="underline underline-offset-2 hover:text-[var(--color-text)]"
            >
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy-policy"
              className="underline underline-offset-2 hover:text-[var(--color-text)]"
            >
              Privacy Policy
            </Link>
            .
          </p>

          {showPrefs && (
            <div className="mt-4 space-y-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5 text-xs">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-[var(--color-text)]">
                    Essential Storage
                  </p>
                  <p className="text-[var(--color-text-muted)]">
                    Required to remember your consent choice.
                  </p>
                </div>
                <span className="shrink-0 rounded bg-[var(--color-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text-subtle)]">
                  Always On
                </span>
              </div>

              <label className="flex cursor-pointer items-center justify-between gap-4 border-t border-[var(--color-border)] pt-3">
                <div>
                  <p className="font-semibold text-[var(--color-text)]">
                    Estimator Personalization
                  </p>
                  <p className="text-[var(--color-text-muted)]">
                    Saves selected property type &amp; finish tier locally.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={personalizationEnabled}
                  onChange={(e) => setPersonalizationEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-sage)]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-4 border-t border-[var(--color-border)] pt-3">
                <div>
                  <p className="font-semibold text-[var(--color-text)]">
                    Anonymous Analytics
                  </p>
                  <p className="text-[var(--color-text-muted)]">
                    Helps improve our Pune design guides (off by default).
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="h-4 w-4 accent-[var(--color-sage)]"
                />
              </label>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {showPrefs ? (
              <button
                type="button"
                onClick={() =>
                  applyConsent(analyticsEnabled, personalizationEnabled)
                }
                className="cursor-pointer rounded-md bg-[var(--color-sage)] px-4 py-2 text-xs font-medium text-[var(--color-bg)] hover:bg-[var(--color-sage-hover)]"
              >
                Save Preferences
              </button>
            ) : (
              <button
                type="button"
                onClick={() => applyConsent(true, true)}
                className="cursor-pointer rounded-md bg-[var(--color-sage)] px-4 py-2 text-xs font-medium text-[var(--color-bg)] hover:bg-[var(--color-sage-hover)]"
              >
                Accept All
              </button>
            )}

            <button
              type="button"
              onClick={() => applyConsent(false, false)}
              className="cursor-pointer rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-4 py-2 text-xs font-medium text-[var(--color-text)] hover:bg-[var(--color-surface)]"
            >
              Essential Only
            </button>

            <button
              type="button"
              onClick={() => setShowPrefs((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium text-[var(--color-text-muted)] hover:bg-[var(--color-surface)] hover:text-[var(--color-text)]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              {showPrefs ? "Hide Preferences" : "Preferences"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
