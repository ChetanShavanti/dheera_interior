import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FLASHY_PRICE_PACKAGES, SERVICES } from "@/data/content";

export const metadata: Metadata = {
  title: "Services & ₹4L+ Packages",
  description:
    "Explore Dheera's ₹4 Lakh starter package, turnkey 2BHK/3BHK interiors, monsoon-ready modular kitchens, wardrobes & 3D visualization across Pune & PCMC.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)]">
          Services &amp; Transparent Pricing
        </p>
        <h1 className="mt-2 font-heading text-4xl font-semibold text-[var(--color-text)] sm:text-5xl lg:text-6xl">
          Dream Home Packages From ₹4 Lakhs
        </h1>
        <p className="mt-4 text-sm text-[var(--color-text-muted)] sm:text-base">
          Choose a ready turnkey package or mix multiple areas of your home in
          our Custom Package Builder.
        </p>
      </div>

      {/* Price Strip */}
      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {FLASHY_PRICE_PACKAGES.map((pkg) => (
          <div
            key={pkg.title}
            className={`flex items-start justify-between gap-3 rounded-xl border p-4 sm:block sm:p-5 ${
              pkg.highlight
                ? "border-[var(--color-sage)] bg-[var(--color-sage)] text-[var(--color-bg)]"
                : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]"
            }`}
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider opacity-80">
                {pkg.badge}
              </p>
              <h2 className="mt-1.5 font-heading text-xl font-semibold leading-tight sm:mt-2 sm:text-2xl">
                {pkg.title}
              </h2>
              <p className="mt-0.5 text-[11px] opacity-80 sm:mt-1 sm:text-xs">{pkg.subtitle}</p>
            </div>
            <p className="shrink-0 whitespace-nowrap font-heading text-[1.7rem] font-semibold leading-none sm:mt-2 sm:text-4xl">
              {pkg.price}
            </p>
          </div>
        ))}
      </div>

      {/* Detailed Service Cards */}
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        {SERVICES.map((service) => (
          <article
            key={service.id}
            className="flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
          >
            <Image
              src={service.image}
              alt={service.imageAlt}
              width={service.imageWidth}
              height={service.imageHeight}
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 50vw"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-heading text-2xl font-semibold text-[var(--color-text)]">
                  {service.title}
                </h2>
                <span className="shrink-0 rounded-full bg-[var(--color-sage)] px-3 py-1 text-xs font-semibold text-[var(--color-bg)]">
                  {service.startingGuide}
                </span>
              </div>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                {service.description}
              </p>
              <ul className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-4 text-xs text-[var(--color-text)]">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[var(--color-sage)]" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <Link
                href="/estimator"
                className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[var(--color-sage)] underline-offset-4 hover:underline"
              >
                Build Custom Quote
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
