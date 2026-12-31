import Link from "next/link";
import { ArrowLeft, Calculator } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent-text)]">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-heading text-5xl font-semibold text-[var(--color-text)] sm:text-6xl">
        This room isn&apos;t built yet.
      </h1>
      <p className="mt-4 max-w-md text-sm text-[var(--color-text-muted)]">
        Explore our ₹4 Lakh starter packages, Before vs After library, or build
        your custom interior estimate.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-[var(--color-sage)] px-5 py-3 text-sm font-medium text-[var(--color-bg)] hover:bg-[var(--color-sage-hover)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back Home
        </Link>
        <Link
          href="/estimator"
          className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 py-3 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]"
        >
          <Calculator className="h-4 w-4" aria-hidden="true" />
          Cost Estimator
        </Link>
      </div>
    </section>
  );
}
