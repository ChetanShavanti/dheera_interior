"use client";

import { useState } from "react";
import Image from "next/image";
import { Ruler, Clock, Palette } from "lucide-react";
import {
  CONCEPT_FILTERS,
  SIGNATURE_CONCEPTS,
  type ConceptFilter,
} from "@/data/content";

export function ConceptsGallery() {
  const [activeFilter, setActiveFilter] = useState<ConceptFilter>("All");

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter signature design concepts"
        className="flex flex-wrap gap-2"
      >
        {CONCEPT_FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter)}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-[var(--color-sage)] bg-[var(--color-sage)] text-[var(--color-bg)]"
                  : "border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Cards Grid — all items stay in server HTML for AEO crawlability */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {SIGNATURE_CONCEPTS.map((concept) => {
          const isVisible =
            activeFilter === "All" || concept.category === activeFilter;

          return (
            <article
              key={concept.id}
              hidden={!isVisible}
              data-cursor="View"
              className={`group flex flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] transition-colors hover:border-[var(--color-border-strong)] ${
                isVisible ? "flex" : "hidden"
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-surface-muted)]">
                <Image
                  src={concept.image}
                  alt={concept.imageAlt}
                  width={1152}
                  height={864}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded bg-[var(--color-bg)]/92 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text)] backdrop-blur-xs">
                  Signature Concept
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-[var(--color-sage)] px-3 py-1 text-xs font-semibold text-[var(--color-bg)] shadow-sm">
                  {concept.startingPrice}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-accent-text)]">
                      {concept.category}
                    </p>
                    <h3 className="mt-1 font-heading text-2xl font-semibold text-[var(--color-text)]">
                      {concept.title}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-xs font-medium text-[var(--color-text-muted)]">
                    {concept.style}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {concept.description}
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--color-border)] pt-4 text-xs">
                  <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
                    <Ruler
                      className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent-text)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="sr-only">Ideal Carpet Area</dt>
                      <dd className="font-medium text-[var(--color-text)]">
                        {concept.idealArea}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
                    <Clock
                      className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent-text)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="sr-only">Estimated Timeline</dt>
                      <dd className="font-medium text-[var(--color-text)]">
                        {concept.timeline}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  <Palette
                    className="mr-0.5 h-3.5 w-3.5 text-[var(--color-text-subtle)]"
                    aria-hidden="true"
                  />
                  {concept.palette.map((swatch) => (
                    <span
                      key={swatch}
                      className="rounded bg-[var(--color-surface)] px-2 py-0.5 text-[11px] text-[var(--color-text-muted)]"
                    >
                      {swatch}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
