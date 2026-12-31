import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Check,
  Compass,
  GraduationCap,
  Hammer,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  FLASHY_PRICE_PACKAGES,
  WHY_INTERIORS_MATTER,
  WHY_TRUST_US,
  TEAM_ACTIVITIES,
  PROCESS_STEPS,
  FAQ_ITEMS,
  PUNE_LOCALITY_GUIDES,
} from "@/data/content";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import {
  LazyBeforeAfterLibrary,
  LazyCostEstimator,
} from "@/components/DynamicSections";
import { EnquiryForm } from "@/components/EnquiryForm";
import { T } from "@/components/T";

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION — Concept-to-Space Transformation Centerpiece */}
      <section
        aria-labelledby="hero-heading"
        className="relative border-b border-[var(--color-border)] bg-[var(--color-bg)]"
      >
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8 lg:pb-20 lg:pt-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Left Copy — Punchy, Low-Reading, Flashy ₹4L Hook */}
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-sage)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-bg)]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <T k="hero.badgePrice" fallback="Starts ₹4 Lakhs Only*" />
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent-text)]">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  <T k="hero.badgeCity" fallback="Pune & PCMC" />
                </span>
              </div>

              <h1
                id="hero-heading"
                className="mt-5 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-[3.4rem]"
              >
                <T k="hero.h1Start" fallback="Make Your Dream Home in" />{" "}
                <span className="text-[var(--color-accent-text)]">
                  <T k="hero.h1Highlight" fallback="₹4 Lakhs Only" />
                </span>
              </h1>

              <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--color-text-muted)]">
                <T
                  k="hero.subtitle"
                  fallback="Bare shell to warm minimalist sanctuary. Engineered by PCCOE Civil Engineers & our full in-house team."
                />
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="#estimator"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-sage)] px-5 py-3.5 text-sm font-semibold text-[var(--color-bg)] transition-colors hover:bg-[var(--color-sage-hover)]"
                >
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  <T k="hero.primaryCta" fallback="Build Custom Package" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 py-3.5 text-sm font-semibold text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-muted)]"
                >
                  <T k="hero.secondaryCta" fallback="Book Free Visit" />
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-[var(--color-border)] pt-5 text-left">
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-subtle)]">
                    <T k="hero.foundersLabel" fallback="Founders" />
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-[var(--color-text)]">
                    <T k="hero.foundersVal" fallback="PCCOE Engineers" />
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-subtle)]">
                    <T k="hero.pricingLabel" fallback="Pricing" />
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-[var(--color-text)]">
                    <T k="hero.pricingVal" fallback="Locked BOQ" />
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-subtle)]">
                    <T k="hero.timelineLabel" fallback="Timeline" />
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-[var(--color-text)]">
                    <T k="hero.timelineVal" fallback="4–10 Weeks" />
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Centerpiece — Interactive Concept-to-Space Transformation */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3 shadow-[0_14px_40px_rgba(31,30,28,0.08)] sm:p-4">
                <div className="mb-2.5 flex items-center justify-between px-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-text)]">
                    <T k="hero.sliderTitle" fallback="Concept-to-Space Transformation" />
                  </p>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--color-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-sage)]">
                    <T k="hero.sliderPill" fallback="Live Drag Slider" />
                  </span>
                </div>
                <BeforeAfterSlider
                  beforeSrc="/images/before-space.jpg"
                  afterSrc="/images/after-space.jpg"
                  beforeAlt="Unfurnished bare-shell Pune apartment living room on possession day"
                  afterAlt="Transformed warm minimalist Pune living room with fluted teak TV wall, curved bouclé sofa, and cove lighting"
                  width={1344}
                  height={756}
                  priority
                  compactCaption
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FLASHY STARTING PRICES STRIP */}
      <section
        aria-labelledby="pricing-heading"
        className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)]">
                <T k="pricing.eyebrow" fallback="Transparent Starting Prices" />
              </p>
              <h2
                id="pricing-heading"
                className="mt-1 font-heading text-3xl font-semibold text-[var(--color-text)] sm:text-4xl"
              >
                <T k="pricing.heading" fallback="Honest Packages Built for Pune Budgets" />
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-sage)] underline-offset-4 hover:underline"
            >
              <T k="pricing.viewAll" fallback="View All Packages" />
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {FLASHY_PRICE_PACKAGES.map((pkg) => (
              <div
                key={pkg.title}
                data-cursor="Select"
                className={`flex flex-col justify-between rounded-xl border p-4 transition-transform duration-200 hover:-translate-y-0.5 sm:p-5 ${
                  pkg.highlight
                    ? "border-[var(--color-sage)] bg-[var(--color-sage)] text-[var(--color-bg)] shadow-md"
                    : "border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)]"
                }`}
              >
                <div>
                  {/* Compact horizontal header on mobile; stacked on sm+ */}
                  <div className="flex items-start justify-between gap-3 sm:block">
                    <div className="min-w-0">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          pkg.highlight
                            ? "bg-[var(--color-bg)]/18 text-[var(--color-bg)]"
                            : "bg-[var(--color-accent-soft)] text-[var(--color-accent-text)]"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <h3
                        className={`mt-2 font-heading text-xl font-semibold leading-tight sm:mt-3 sm:text-2xl ${
                          pkg.highlight
                            ? "text-[var(--color-bg)]"
                            : "text-[var(--color-text)]"
                        }`}
                      >
                        {pkg.title}
                      </h3>
                      <p
                        className={`mt-0.5 text-[11px] sm:mt-1 sm:text-xs ${
                          pkg.highlight
                            ? "text-[var(--color-bg)]/85"
                            : "text-[var(--color-text-muted)]"
                        }`}
                      >
                        {pkg.subtitle}
                      </p>
                    </div>

                    <div className="shrink-0 text-right sm:mt-2.5 sm:text-left">
                      <span className="block whitespace-nowrap font-heading text-[1.7rem] font-semibold leading-none sm:inline sm:text-3xl lg:text-4xl">
                        {pkg.price}
                      </span>
                      <span
                        className={`mt-1 block text-[11px] sm:ml-1.5 sm:mt-0 sm:inline sm:text-xs ${
                          pkg.highlight
                            ? "text-[var(--color-bg)]/80"
                            : "text-[var(--color-text-subtle)]"
                        }`}
                      >
                        {pkg.suffix}
                      </span>
                    </div>
                  </div>

                  {/* Inline pills on mobile for low vertical height; checklist on sm+ */}
                  <ul className="mt-3 flex flex-wrap gap-1.5 border-t border-current/15 pt-3 text-[11px] sm:mt-4 sm:flex-col sm:space-y-1.5 sm:gap-0 sm:text-xs">
                    {pkg.features.map((f) => (
                      <li
                        key={f}
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 sm:rounded-none sm:bg-transparent sm:px-0 sm:py-0 sm:gap-2 ${
                          pkg.highlight
                            ? "bg-[var(--color-bg)]/12"
                            : "bg-[var(--color-surface)]"
                        }`}
                      >
                        <Check className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="#estimator"
                  className={`mt-3.5 inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold transition-colors sm:mt-5 sm:py-2.5 ${
                    pkg.highlight
                      ? "bg-[var(--color-bg)] text-[var(--color-sage)] hover:bg-[var(--color-surface)]"
                      : "bg-[var(--color-sage)] text-[var(--color-bg)] hover:bg-[var(--color-sage-hover)]"
                  }`}
                >
                  <T k="pricing.cta" fallback="Estimate This" />
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] text-[var(--color-text-subtle)]">
            <T
              k="pricing.note"
              fallback="*₹4 Lakhs starter applies to curated modular starter scopes (excl. GST & loose appliances). Final price locked in BOQ."
            />
          </p>
        </div>
      </section>

      {/* 3. WHY INTERIORS MATTER (Quick Visual Stats) */}
      <section
        aria-labelledby="why-interiors-heading"
        className="border-b border-[var(--color-border)] bg-[var(--color-bg)] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)]">
              <T k="whyMatter.eyebrow" fallback="Why Interiors Matter" />
            </p>
            <h2
              id="why-interiors-heading"
              className="mt-1 font-heading text-3xl font-semibold text-[var(--color-text)] sm:text-4xl"
            >
              <T k="whyMatter.heading" fallback="More Than Paint — Real Everyday Value" />
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {WHY_INTERIORS_MATTER.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-center sm:p-6"
              >
                <p className="font-heading text-4xl font-semibold text-[var(--color-sage)] sm:text-5xl">
                  {item.stat}
                </p>
                <h3 className="mt-2 font-sans text-sm font-semibold text-[var(--color-text)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                  {item.line}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BEFORE VS AFTER INTERIOR LIBRARY (Lazy Loaded + Skeleton) */}
      <section
        id="library"
        aria-labelledby="library-heading"
        className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)]">
                <T k="library.eyebrow" fallback="Interactive Library" />
              </p>
              <h2
                id="library-heading"
                className="mt-1 font-heading text-3xl font-semibold text-[var(--color-text)] sm:text-4xl lg:text-5xl"
              >
                <T k="library.heading" fallback="Before vs After Interior Library" />
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-sage)] underline-offset-4 hover:underline"
            >
              <T k="library.viewAll" fallback="Open Full Gallery" />
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <LazyBeforeAfterLibrary />

          {/* Interactive 3D Walkthrough Callout */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-[var(--color-sage)]/30 bg-[var(--color-sage)] p-5 text-[var(--color-bg)] sm:flex-row sm:items-center sm:p-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-bg)]/80">
                New · Play Like a Video Game
              </p>
              <h3 className="mt-1 font-heading text-2xl font-semibold sm:text-3xl">
                Interactive 3D Walkthrough — 2BHK + Kids Room
              </h3>
              <p className="mt-1 text-xs text-[var(--color-bg)]/85">
                Walk room-to-room with WASD/touch controls, Dollhouse cutaway, live mini-map &amp; finish themes.
              </p>
            </div>
            <Link
              href="/walkthrough"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[var(--color-bg)] px-5 py-3 text-xs font-semibold text-[var(--color-sage)] transition-colors hover:bg-[var(--color-surface)]"
            >
              Launch 3D Tour
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE COST ESTIMATOR & CUSTOM PACKAGE BUILDER (Lazy Loaded + Skeleton) */}
      <section
        id="estimator"
        aria-labelledby="estimator-heading"
        className="border-b border-[var(--color-border)] bg-[var(--color-bg)] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)]">
              <T k="estimatorSection.eyebrow" fallback="Create Your Own Package" />
            </p>
            <h2
              id="estimator-heading"
              className="mt-1 font-heading text-3xl font-semibold text-[var(--color-text)] sm:text-4xl lg:text-5xl"
            >
              <T k="estimatorSection.heading" fallback="Pune Cost Estimator & Custom Room Builder" />
            </h2>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              <T k="estimatorSection.subtitle" fallback="Pick a ready package or add multiple areas of your home in 60 seconds." />
            </p>
          </div>

          <div className="mt-8">
            <LazyCostEstimator />
          </div>
        </div>
      </section>

      {/* 6. WHY TRUST US & ABOUT US (PCCOE CIVIL ENGINEERS + TEAM) */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <T k="aboutSection.eyebrow" fallback="About Us · Why Trust Dheera" />
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-heading text-3xl font-semibold text-[var(--color-text)] sm:text-4xl lg:text-5xl"
              >
                <T k="aboutSection.heading" fallback="Civil Engineers From PCCOE. Built by a Full Team." />
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
                <T
                  k="aboutSection.body"
                  fallback="Dheera's co-founders are Civil Engineers from Pimpri Chinchwad College of Engineering (PCCOE), Pune. Our dedicated in-house team handles every activity — from 3D design & factory modules to electrical, ceiling, painting & handover quality checks."
                />
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--color-sage)] px-5 py-2.5 text-xs font-semibold text-[var(--color-bg)] hover:bg-[var(--color-sage-hover)]"
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <T k="aboutSection.teamBtn" fallback="Meet Our Team Story" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]"
                >
                  <T k="aboutSection.founderBtn" fallback="Talk to a Founder" />
                </Link>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {WHY_TRUST_US.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-5"
                  >
                    <ShieldCheck
                      className="h-5 w-5 text-[var(--color-sage)]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-2.5 font-heading text-xl font-semibold text-[var(--color-text)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">
                      {item.line}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-5">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-text)]">
                  <Hammer className="h-3.5 w-3.5" aria-hidden="true" />
                  <T k="aboutSection.teamBanner" fallback="One Professional Team Handles Everything" />
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {TEAM_ACTIVITIES.map((member) => (
                    <div
                      key={member.role}
                      className="rounded bg-[var(--color-surface)] px-3 py-2 text-xs"
                    >
                      <p className="font-semibold text-[var(--color-text)]">
                        {member.role}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--color-text-muted)]">
                        {member.scope}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. COMPACT 5-STEP PROCESS */}
      <section
        id="process"
        aria-labelledby="process-heading"
        className="border-b border-[var(--color-border)] bg-[var(--color-bg)] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <T k="process.eyebrow" fallback="Zero Stress Process" />
              </p>
              <h2
                id="process-heading"
                className="mt-1 font-heading text-3xl font-semibold text-[var(--color-text)] sm:text-4xl"
              >
                <T k="process.heading" fallback="5 Steps to Keys-Ready Handover" />
              </h2>
            </div>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-heading text-3xl font-semibold text-[var(--color-accent-text)]">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-medium text-[var(--color-text-subtle)]">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-2 font-heading text-xl font-semibold text-[var(--color-text)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. COMPACT AEO FAQs & LOCALITY TABLE */}
      <section
        id="faqs"
        aria-labelledby="faqs-heading"
        className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="faqs-heading"
            className="font-heading text-3xl font-semibold text-[var(--color-text)] sm:text-4xl"
          >
            <T k="faqs.heading" fallback="Quick Answers for Pune & PCMC Homeowners" />
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FAQ_ITEMS.map((faq) => (
              <article
                key={faq.id}
                className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-5"
              >
                <h3 className="font-heading text-xl font-semibold leading-snug text-[var(--color-text)]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)]">
            <table className="w-full min-w-[580px] border-collapse text-left text-xs sm:text-sm">
              <thead className="border-b border-[var(--color-border)] bg-[var(--color-surface)]/50 text-[11px] uppercase tracking-[0.1em] text-[var(--color-text-subtle)]">
                <tr>
                  <th className="px-5 py-3 font-semibold">Pune / PCMC Area</th>
                  <th className="px-5 py-3 font-semibold">Typical Homes</th>
                  <th className="px-5 py-3 font-semibold">Budget Range</th>
                  <th className="px-5 py-3 font-semibold">Focus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {PUNE_LOCALITY_GUIDES.map((row) => (
                  <tr key={row.locality}>
                    <td className="px-5 py-3 font-medium text-[var(--color-text)]">
                      {row.locality}
                    </td>
                    <td className="px-5 py-3 text-[var(--color-text-muted)]">
                      {row.commonConfigs}
                    </td>
                    <td className="px-5 py-3 font-semibold text-[var(--color-sage)]">
                      {row.typicalBudget}
                    </td>
                    <td className="px-5 py-3 text-xs text-[var(--color-text-muted)]">
                      {row.studioNotes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. DIRECT ENQUIRY (Synced Live to Google Sheets) */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="bg-[var(--color-bg)] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent-text)]">
              <T k="contactSection.eyebrow" fallback="Free Site Visit & Quote" />
            </p>
            <h2
              id="contact-heading"
              className="mt-1 font-heading text-3xl font-semibold text-[var(--color-text)] sm:text-4xl lg:text-5xl"
            >
              <T k="contactSection.heading" fallback="Start Your ₹4L+ Home Makeover" />
            </h2>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
