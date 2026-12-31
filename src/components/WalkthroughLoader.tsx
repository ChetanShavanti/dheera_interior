"use client";

import dynamic from "next/dynamic";

export const LazyWalkthrough3D = dynamic(
  () => import("@/components/Walkthrough3D").then((mod) => mod.Walkthrough3D),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        aria-label="Loading interactive 3D walkthrough"
        className="space-y-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
      >
        <div className="dheera-skeleton h-12 w-full rounded-lg" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="dheera-skeleton h-[440px] rounded-xl sm:h-[540px] lg:col-span-9 lg:h-[600px]" />
          <div className="dheera-skeleton h-[440px] rounded-xl lg:col-span-3 lg:h-[600px]" />
        </div>
      </div>
    ),
  }
);
