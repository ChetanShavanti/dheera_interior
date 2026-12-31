"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock } from "lucide-react";
import { BEFORE_AFTER_LIBRARY } from "@/data/content";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";

export function BeforeAfterLibrary() {
  const [selectedId, setSelectedId] = useState(BEFORE_AFTER_LIBRARY[0].id);
  const [isSwitching, setIsSwitching] = useState(false);

  const active =
    BEFORE_AFTER_LIBRARY.find((item) => item.id === selectedId) ||
    BEFORE_AFTER_LIBRARY[0];

  const handleSelect = (id: string) => {
    if (id === selectedId) return;
    setIsSwitching(true);
    setSelectedId(id);
    window.setTimeout(() => setIsSwitching(false), 180);
  };

  return (
    <div className="space-y-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-4 sm:p-8 lg:p-10">
      {/* Header + Room Tabs */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-text)]">
            Before vs After Library · {BEFORE_AFTER_LIBRARY.length} Spaces
          </p>
          <h3 className="mt-1 font-heading text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
            {active.title}
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Choose a room transformation"
          className="flex flex-wrap gap-2"
        >
          {BEFORE_AFTER_LIBRARY.map((item) => {
            const isActive = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(item.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "border-[var(--color-sage)] bg-[var(--color-sage)] text-[var(--color-bg)]"
                    : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Drag Slider with Skeleton Transition */}
      <div data-cursor="Drag" className="relative">
        {isSwitching && (
          <div
            aria-hidden="true"
            className="dheera-skeleton absolute inset-0 z-10 aspect-[16/9] rounded-lg"
          />
        )}
        <BeforeAfterSlider
          key={active.id}
          beforeSrc={active.beforeSrc}
          afterSrc={active.afterSrc}
          beforeAlt={active.beforeAlt}
          afterAlt={active.afterAlt}
          width={active.width}
          height={active.height}
        />
      </div>

      {/* Flashy Price & Spec Strip */}
      <div className="flex flex-col gap-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          <span className="inline-flex items-center rounded-full bg-[var(--color-sage)] px-3 py-1 font-semibold text-[var(--color-bg)]">
            {active.priceTag}
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-[var(--color-text)]">
            <Clock className="h-3.5 w-3.5 text-[var(--color-accent-text)]" aria-hidden="true" />
            {active.timeline}
          </span>
          {active.highlights.map((h) => (
            <span
              key={h}
              className="inline-flex items-center gap-1 text-[var(--color-text-muted)]"
            >
              <Check className="h-3.5 w-3.5 text-[var(--color-sage)]" aria-hidden="true" />
              {h}
            </span>
          ))}
        </div>
        <Link
          href="/estimator"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-[var(--color-sage)] px-4 py-2 text-xs font-semibold text-[var(--color-sage)] transition-colors hover:bg-[var(--color-sage)] hover:text-[var(--color-bg)]"
        >
          Customize Price
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Thumbnail Library Grid */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {BEFORE_AFTER_LIBRARY.map((item) => {
          const isActive = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              data-cursor="View"
              className={`group cursor-pointer overflow-hidden rounded-lg border text-left transition-all ${
                isActive
                  ? "border-[var(--color-sage)] ring-2 ring-[var(--color-sage)]/25"
                  : "border-[var(--color-border)] hover:border-[var(--color-border-strong)]"
              }`}
            >
              <div className="relative grid aspect-[16/9] grid-cols-2 overflow-hidden bg-[var(--color-surface-muted)]">
                <Image
                  src={item.beforeSrc}
                  alt={`Before ${item.label}`}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  sizes="(max-width: 768px) 25vw, 15vw"
                  className="h-full w-full object-cover"
                />
                <Image
                  src={item.afterSrc}
                  alt={`After ${item.label}`}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  sizes="(max-width: 768px) 25vw, 15vw"
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-1/2 top-1/2 h-full w-0.5 -translate-x-1/2 -translate-y-1/2 bg-[var(--color-bg)]" />
              </div>
              <div className="flex items-center justify-between gap-2 bg-[var(--color-surface)]/70 px-3 py-2">
                <span className="truncate text-xs font-semibold text-[var(--color-text)]">
                  {item.label}
                </span>
                <span className="shrink-0 text-[11px] font-semibold text-[var(--color-accent-text)]">
                  {item.priceTag}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
