import type { Metadata } from "next";
import { LazyCostEstimator } from "@/components/DynamicSections";

export const metadata: Metadata = {
  title: "Pune Cost Estimator & Custom Package Builder",
  description:
    "Estimate your 1BHK/2BHK/3BHK home interiors in Pune & PCMC starting from ₹4 Lakhs, or create your own custom multi-area package.",
  alternates: { canonical: "/estimator" },
};

export default function EstimatorPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)]">
          Starts ₹4 Lakhs Only*
        </p>
        <h1 className="mt-2 font-heading text-4xl font-semibold text-[var(--color-text)] sm:text-5xl">
          Build Your Custom Interior Package
        </h1>
        <p className="mt-3 text-sm text-[var(--color-text-muted)]">
          Mix multiple areas of your home, adjust quantities, and get an instant
          Pune ballpark estimate in ₹ Lakhs.
        </p>
      </div>

      <div className="mt-10">
        <LazyCostEstimator />
      </div>
    </div>
  );
}
