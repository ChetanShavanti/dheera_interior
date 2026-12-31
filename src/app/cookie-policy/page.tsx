import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Overview of strictly first-party cookies and localStorage keys used by Dheera Interiors Studio, with zero third-party ad tracking.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-accent-text)] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Dheera Home
      </Link>

      <h1 className="mt-6 font-heading text-4xl font-semibold text-[var(--color-text)] sm:text-5xl">
        Cookie Policy
      </h1>
      <p className="mt-2 text-xs text-[var(--color-text-subtle)]">
        Last updated: December 2026 · Strictly First-Party Storage
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--color-text-muted)]">
        <p>
          {SITE_CONFIG.legalName} respects your privacy under India’s Digital
          Personal Data Protection (DPDP) Act, 2023. We do not read or inject
          third-party advertising cookies, and any optional analytics script
          remains strictly blocked until you explicitly click{" "}
          <strong className="text-[var(--color-text)]">Accept All</strong> or
          enable Analytics in Preferences.
        </p>

        <div className="overflow-x-auto rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
          <table className="w-full min-w-[520px] border-collapse text-left text-xs">
            <thead className="border-b border-[var(--color-border)] bg-[var(--color-bg)] uppercase tracking-[0.08em] text-[var(--color-text-subtle)]">
              <tr>
                <th className="px-4 py-3 font-semibold">Key / Name</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Purpose</th>
                <th className="px-4 py-3 font-semibold">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              <tr>
                <td className="px-4 py-3 font-mono text-[var(--color-text)]">
                  dheera_consent
                </td>
                <td className="px-4 py-3">Essential</td>
                <td className="px-4 py-3">
                  Stores your cookie &amp; privacy preference choice so we do
                  not re-prompt on every visit.
                </td>
                <td className="px-4 py-3">12 months</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-[var(--color-text)]">
                  dheera_preferences
                </td>
                <td className="px-4 py-3">Personalization</td>
                <td className="px-4 py-3">
                  Remembers non-sensitive estimator selections (property type,
                  carpet area, scope, finish tier) in localStorage only.
                </td>
                <td className="px-4 py-3">Until cleared or revoked</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-mono text-[var(--color-text)]">
                  _ga (optional)
                </td>
                <td className="px-4 py-3">Analytics</td>
                <td className="px-4 py-3">
                  Only loaded if you opt in and a GA Measurement ID is
                  configured by the studio.
                </td>
                <td className="px-4 py-3">Per consent</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          You can review, change, or withdraw your consent anytime using the{" "}
          <strong className="text-[var(--color-text)]">Cookie Settings</strong>{" "}
          link in the footer of every page. Revoking Personalization
          immediately clears your saved estimator preferences from your browser.
        </p>
      </div>
    </section>
  );
}
