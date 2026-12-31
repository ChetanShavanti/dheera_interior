import type { Metadata } from "next";
import { Instagram, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import {
  SITE_CONFIG,
  DEFAULT_WHATSAPP_MESSAGE,
  buildWhatsAppUrl,
} from "@/lib/site-config";
import { EnquiryForm } from "@/components/EnquiryForm";
import { T } from "@/components/T";

export const metadata: Metadata = {
  title: "Contact & Book Free Site Visit",
  description:
    "Book a free interior consultation in Pune or PCMC. Call +91 72768 94197 or share your floorplan on WhatsApp with Dheera's PCCOE civil engineer team.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)]">
              <T k="hero.badgeCity" fallback="Pune & PCMC Studio" />
            </p>
            <h1 className="mt-2 font-heading text-4xl font-semibold text-[var(--color-text)] sm:text-5xl">
              <T k="nav.cta" fallback="Book Your Free Consultation" />
            </h1>
            <p className="mt-3 text-sm text-[var(--color-text-muted)]">
              <T
                k="contactSection.subtitle"
                fallback="Speak directly with our engineering team. Zero pressure, locked BOQ options starting from ₹4 Lakhs."
              />
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="flex items-center gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 text-sm text-[var(--color-text)] hover:border-[var(--color-border-strong)]"
            >
              <Phone className="h-4 w-4 text-[var(--color-accent-text)]" aria-hidden="true" />
              <div>
                <p className="text-xs text-[var(--color-text-subtle)]">Call Directly</p>
                <p className="font-semibold">{SITE_CONFIG.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 text-sm text-[var(--color-text)] hover:border-[var(--color-border-strong)]"
            >
              <MessageCircle className="h-4 w-4 text-[var(--color-sage)]" aria-hidden="true" />
              <div>
                <p className="text-xs text-[var(--color-text-subtle)]">WhatsApp Floorplan</p>
                <p className="font-semibold">Instant reply · {SITE_CONFIG.hours}</p>
              </div>
            </a>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 text-sm text-[var(--color-text)] hover:border-[var(--color-border-strong)]"
            >
              <Instagram className="h-4 w-4 text-[var(--color-accent-text)]" aria-hidden="true" />
              <div>
                <p className="text-xs text-[var(--color-text-subtle)]">Instagram</p>
                <p className="font-semibold">{SITE_CONFIG.instagramHandle}</p>
              </div>
            </a>

            <div className="flex items-start gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-text)]" aria-hidden="true" />
              <span className="text-[var(--color-text-muted)]">
                {SITE_CONFIG.studioAddress}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-lg bg-[var(--color-sage-soft)]/70 p-4 text-xs text-[var(--color-text-muted)]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-sage)]" aria-hidden="true" />
            <span>
              Enquiries save directly to our studio queue. DPDP Act compliant —
              never shared or sold.
            </span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}
