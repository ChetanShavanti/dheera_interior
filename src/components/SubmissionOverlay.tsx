"use client";

import { Loader2 } from "lucide-react";

interface SubmissionOverlayProps {
  visible: boolean;
  title?: string;
  subtitle?: string;
}

/**
 * Full-screen warm minimalist submission overlay so users clearly see
 * their consultation enquiry or estimate request is actively submitting.
 */
export function SubmissionOverlay({
  visible,
  title = "Submitting your request...",
  subtitle = "Saving your details securely with our Pune team. Please keep this tab open.",
}: SubmissionOverlayProps) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[var(--color-bg)]/85 px-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-sm rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg)] p-7 text-center shadow-[0_18px_50px_rgba(31,30,28,0.14)]">
        <div className="relative mx-auto flex h-14 w-14 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-[var(--color-border)]"
          />
          <Loader2
            className="h-14 w-14 animate-spin text-[var(--color-sage)]"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <span
            aria-hidden="true"
            className="absolute font-heading text-xl font-semibold text-[var(--color-text)]"
          >
            D
          </span>
        </div>

        <h3 className="mt-5 font-heading text-2xl font-semibold text-[var(--color-text)]">
          {title}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-muted)]">
          {subtitle}
        </p>

        <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
          <div className="dheera-skeleton h-full w-full rounded-full bg-[var(--color-sage)]/40" />
        </div>
      </div>
    </div>
  );
}
