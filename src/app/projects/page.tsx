import type { Metadata } from "next";
import { ConceptsGallery } from "@/components/ConceptsGallery";
import { LazyBeforeAfterLibrary } from "@/components/DynamicSections";

export const metadata: Metadata = {
  title: "Before vs After Library & Concepts",
  description:
    "Explore Dheera's interactive Before vs After interior transformation library for living rooms, modular kitchens, master bedrooms & compact 2BHK flats in Pune.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)]">
          Pre-Launch Lookbook
        </p>
        <h1 className="mt-2 font-heading text-4xl font-semibold text-[var(--color-text)] sm:text-5xl lg:text-6xl">
          Before vs After Interior Library
        </h1>
        <p className="mt-3 text-sm text-[var(--color-text-muted)] sm:text-base">
          Drag between bare-shell possession photos and finished Dheera concepts
          across 4 Pune apartment spaces.
        </p>
      </div>

      <div className="mt-10">
        <LazyBeforeAfterLibrary />
      </div>

      <div className="mt-16">
        <h2 className="mb-6 font-heading text-3xl font-semibold text-[var(--color-text)] sm:text-4xl">
          Signature Concepts
        </h2>
        <ConceptsGallery />
      </div>
    </div>
  );
}
