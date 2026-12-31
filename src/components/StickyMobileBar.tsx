"use client";

import Link from "next/link";
import { Phone, MessageCircle, FileText } from "lucide-react";
import {
  SITE_CONFIG,
  DEFAULT_WHATSAPP_MESSAGE,
  buildWhatsAppUrl,
} from "@/lib/site-config";
import { useLanguage } from "@/components/LanguageProvider";

export function StickyMobileBar() {
  const { t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <div
      role="region"
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-[var(--color-bg)]/98 px-2 py-2 shadow-[0_-4px_16px_rgba(31,30,28,0.08)] backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:${SITE_CONFIG.phone}`}
          aria-label="Call Dheera Interiors"
          className="flex flex-col items-center justify-center gap-0.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-2 text-xs font-medium text-[var(--color-text)]"
        >
          <Phone className="h-4 w-4 text-[var(--color-accent-text)]" aria-hidden="true" />
          <span>{t.mobileBar.call}</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Dheera on WhatsApp"
          className="flex flex-col items-center justify-center gap-0.5 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-2 text-xs font-medium text-[var(--color-text)]"
        >
          <MessageCircle className="h-4 w-4 text-[var(--color-sage)]" aria-hidden="true" />
          <span>{t.mobileBar.whatsapp}</span>
        </a>
        <Link
          href="/contact"
          aria-label="Get a free interior quote"
          className="flex flex-col items-center justify-center gap-0.5 rounded-md bg-[var(--color-sage)] px-2 py-2 text-xs font-medium text-[var(--color-bg)]"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>{t.mobileBar.quote}</span>
        </Link>
      </div>
    </div>
  );
}
