import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Box, Compass, Eye, Sparkles } from "lucide-react";
import { HomestylerTour } from "@/components/HomestylerTour";

export const metadata: Metadata = {
  title: "3D & Stitched Photo Tour — 2BHK + Kids Room",
  description:
    "Explore a Homestyler-style stitched photorealistic 2BHK + Kids Room tour in Pune. Drag across rooms, click floor hotspots, toggle Bare Shell vs Finished, or play in Dollhouse 3D.",
  alternates: { canonical: "/walkthrough" },
};

export default function WalkthroughPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)]">
            Homestyler-Style Virtual Tour · 2BHK + Kids Room
          </p>
          <h1 className="mt-1 font-heading text-4xl font-semibold text-[var(--color-text)] sm:text-5xl">
            Walk Through a Real 2BHK
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--color-text-muted)]">
            Our real interior renders stitched into a smooth, interactive tour —
            drag across rooms, tap glowing floor hotspots, compare Bare Shell vs
            Finished, or switch to the playable 3D model.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--color-sage)] px-4 py-2.5 text-xs font-semibold text-[var(--color-sage)] hover:bg-[var(--color-sage)] hover:text-[var(--color-bg)]"
        >
          Request 3D for My Flat
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <HomestylerTour />

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="flex items-center gap-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-xs">
          <Sparkles className="h-4 w-4 shrink-0 text-[var(--color-sage)]" aria-hidden="true" />
          <span className="font-medium text-[var(--color-text)]">
            8 Stitched Real Rooms
          </span>
        </div>
        <div className="flex items-center gap-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-xs">
          <Eye className="h-4 w-4 shrink-0 text-[var(--color-accent-text)]" aria-hidden="true" />
          <span className="font-medium text-[var(--color-text)]">
            Bare Shell Toggle
          </span>
        </div>
        <div className="flex items-center gap-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-xs">
          <Compass className="h-4 w-4 shrink-0 text-[var(--color-sage)]" aria-hidden="true" />
          <span className="font-medium text-[var(--color-text)]">
            Clickable Floor Hotspots
          </span>
        </div>
        <div className="flex items-center gap-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-xs">
          <Box className="h-4 w-4 shrink-0 text-[var(--color-accent-text)]" aria-hidden="true" />
          <span className="font-medium text-[var(--color-text)]">
            Playable 3D Dollhouse
          </span>
        </div>
      </div>
    </div>
  );
}
