import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Dheera Interiors Studio collects, uses, and protects your personal information in accordance with India's Digital Personal Data Protection (DPDP) Act, 2023.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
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
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-[var(--color-text-subtle)]">
        Last updated: December 2026 · DPDP Act 2023 Compliant
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--color-text-muted)]">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-[var(--color-text)]">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you submit our Consultation Enquiry form or unlock an estimate
            in the Pune Interior Cost Estimator, {SITE_CONFIG.legalName}{" "}
            collects only the contact details you voluntarily share: your name,
            Indian mobile number, email address, property configuration,
            approximate locality in Pune/PCMC, indicative budget, and optional
            project notes.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-2xl font-semibold text-[var(--color-text)]">
            2. How We Use Your Data
          </h2>
          <p className="mt-2">
            We process your personal information solely to respond to your
            interior design enquiry, schedule site visits, share ballpark or
            itemized Bills of Quantities (BOQs), and coordinate project
            communication. We do not sell, rent, or trade your personal data to
            third-party brokers.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-2xl font-semibold text-[var(--color-text)]">
            3. First-Party Storage &amp; Form Processing
          </h2>
          <p className="mt-2">
            Non-sensitive preferences such as your selected property type,
            carpet area, scope, and finish tier are stored only in first-party
            browser storage (if personalization is permitted) to streamline your
            next visit. Form submissions are routed securely via our configured
            form processor (Google Sheets, Web3Forms, or Formspree) directly to
            our studio team.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-2xl font-semibold text-[var(--color-text)]">
            4. Your Rights Under India’s DPDP Act
          </h2>
          <p className="mt-2">
            You have the right to request access to, correction of, or erasure
            of your personal data, and to withdraw cookie or contact consent at
            any time. To exercise these rights, please email{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-medium text-[var(--color-sage)] underline"
            >
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>

        <div>
          <h2 className="font-heading text-2xl font-semibold text-[var(--color-text)]">
            5. Contact &amp; Grievance Officer
          </h2>
          <p className="mt-2">
            {SITE_CONFIG.legalName}
            <br />
            {SITE_CONFIG.studioAddress}
            <br />
            Email: {SITE_CONFIG.email} · Phone: {SITE_CONFIG.phoneDisplay}
          </p>
        </div>
      </div>
    </section>
  );
}
