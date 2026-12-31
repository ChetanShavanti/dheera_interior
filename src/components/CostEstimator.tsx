"use client";

import { useState, useEffect, useMemo } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Lock,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { SubmissionOverlay } from "@/components/SubmissionOverlay";
import {
  PROPERTY_TYPES,
  SCOPE_OPTIONS,
  FINISH_TIERS,
  CUSTOM_AREA_ITEMS,
  calculateEstimate,
  formatLakhs,
  formatLakhsExact,
  type PropertyType,
  type ScopeType,
  type FinishTier,
  type CustomAreaSelections,
} from "@/lib/estimator";
import {
  isValidIndianMobile,
  isValidEmail,
  normalizeIndianMobile,
  formatIndianMobile,
} from "@/lib/validation";
import { submitLeadForm } from "@/lib/form-handler";
import { getSavedPreferences, savePreferences } from "@/lib/consent";
import { buildWhatsAppUrl } from "@/lib/site-config";

const TOTAL_STEPS = 5;

const DEFAULT_CUSTOM_AREAS: CustomAreaSelections = {
  modular_kitchen: 1,
  wardrobe: 2,
  living_tv: 1,
};

export function CostEstimator() {
  const [step, setStep] = useState(1);
  const [propertyType, setPropertyType] = useState<PropertyType>("2bhk");
  const [carpetArea, setCarpetArea] = useState(820);
  const [scope, setScope] = useState<ScopeType>("full_home");
  const [finishTier, setFinishTier] = useState<FinishTier>("essential");
  const [customAreas, setCustomAreas] = useState<CustomAreaSelections>(
    DEFAULT_CUSTOM_AREAS
  );
  const [restoredFromPrefs, setRestoredFromPrefs] = useState(false);

  // Lead gate fields
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    mobile?: string;
    email?: string;
    custom?: string;
    submit?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [providerMode, setProviderMode] = useState<string | null>(null);

  useEffect(() => {
    const saved = getSavedPreferences();
    if (saved) {
      setPropertyType(saved.propertyType);
      setCarpetArea(saved.carpetArea);
      setScope(saved.scope);
      setFinishTier(saved.finishTier);
      if (saved.customAreas && Object.keys(saved.customAreas).length > 0) {
        setCustomAreas(saved.customAreas);
      }
      setRestoredFromPrefs(true);
    }
  }, []);

  const currentProperty = useMemo(
    () =>
      PROPERTY_TYPES.find((p) => p.id === propertyType) || PROPERTY_TYPES[1],
    [propertyType]
  );

  const selectedCustomCount = useMemo(
    () => Object.values(customAreas).reduce((sum, n) => sum + (n > 0 ? 1 : 0), 0),
    [customAreas]
  );

  const estimate = useMemo(
    () =>
      calculateEstimate(
        propertyType,
        carpetArea,
        scope,
        finishTier,
        customAreas
      ),
    [propertyType, carpetArea, scope, finishTier, customAreas]
  );

  const handlePropertySelect = (id: PropertyType) => {
    setPropertyType(id);
    const prop = PROPERTY_TYPES.find((p) => p.id === id);
    if (prop) {
      setCarpetArea(prop.defaultArea);
    }
  };

  const toggleCustomArea = (id: string) => {
    setCustomAreas((prev) => {
      const current = prev[id] || 0;
      const next = { ...prev, [id]: current > 0 ? 0 : 1 };
      return next;
    });
    setErrors((prev) => ({ ...prev, custom: undefined }));
  };

  const adjustCustomAreaQty = (id: string, delta: number) => {
    setCustomAreas((prev) => {
      const current = prev[id] || 0;
      const updated = Math.min(6, Math.max(0, current + delta));
      return { ...prev, [id]: updated };
    });
    setErrors((prev) => ({ ...prev, custom: undefined }));
  };

  const handleNextStep = () => {
    if (step === 3 && scope === "custom" && selectedCustomCount === 0) {
      setErrors({
        custom: "Select at least one home area to build your custom package.",
      });
      return;
    }
    setErrors({});
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const handleUnlockEstimate = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!isValidIndianMobile(mobile)) {
      nextErrors.mobile = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!isValidEmail(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const result = await submitLeadForm({
        source: "cost_estimator",
        name: name.trim(),
        phone: formatIndianMobile(normalizeIndianMobile(mobile)),
        email: email.trim(),
        propertyType: currentProperty.label,
        carpetArea,
        scope:
          scope === "custom" && estimate.customItemsSummary.length > 0
            ? `Custom: ${estimate.customItemsSummary.join(", ")}`
            : estimate.scopeLabel,
        finishTier: estimate.tierLabel,
        estimateSummary: estimate.summaryText,
      });

      savePreferences({
        propertyType,
        carpetArea,
        scope,
        finishTier,
        customAreas,
      });
      setReferenceId(result.referenceId);
      setProviderMode(result.provider);
      setUnlocked(true);
    } catch (err) {
      setErrors({
        submit:
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setUnlocked(false);
    setStep(1);
    setErrors({});
  };

  const customLine =
    scope === "custom" && estimate.customItemsSummary.length > 0
      ? `\n• Custom Areas: ${estimate.customItemsSummary.join(", ")}`
      : "";

  const whatsappMessage = `Hi Dheera! I used your Pune Interior Cost Estimator:\n• Property: ${estimate.propertyLabel} (${carpetArea} sq. ft.)\n• Scope: ${estimate.scopeLabel}${customLine}\n• Finish Tier: ${estimate.tierLabel}\n• Ballpark Estimate: ${formatLakhsExact(estimate.lowLakhs)} – ${formatLakhsExact(estimate.highLakhs)}\n• Estimated Timeline: ${estimate.timelineLabel}\n${referenceId ? `• Ref: ${referenceId}\n` : ""}\nI'd love a free consultation and locked BOQ!`;

  return (
    <>
      <SubmissionOverlay
        visible={submitting}
        title="Preparing your custom estimate..."
        subtitle="Calculating your Pune ballpark breakdown and saving your package securely."
      />
      <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] shadow-[0_8px_30px_rgba(31,30,28,0.05)]">
      {/* Top Progress Strip */}
      <div className="border-b border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-text)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {unlocked
                ? "Your Personalized Estimate"
                : `Step ${step} of ${TOTAL_STEPS}`}
            </span>
          </div>
          <div className="text-xs font-medium text-[var(--color-text-muted)]">
            {currentProperty.label} · {carpetArea} sq. ft. ·{" "}
            {scope === "custom"
              ? `Custom (${selectedCustomCount} areas)`
              : estimate.tierLabel}
          </div>
        </div>

        {!unlocked && (
          <div className="mt-3 grid grid-cols-5 gap-1.5" aria-hidden="true">
            {Array.from({ length: TOTAL_STEPS }).map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-colors ${
                  idx + 1 <= step
                    ? "bg-[var(--color-sage)]"
                    : "bg-[var(--color-border-strong)]/60"
                }`}
              />
            ))}
          </div>
        )}

        {restoredFromPrefs && !unlocked && (
          <p className="mt-2.5 text-xs text-[var(--color-sage)]">
            Welcome back — loaded your saved preferences ({currentProperty.label}
            , {estimate.tierLabel}).
          </p>
        )}
      </div>

      {/* Main Content */}
      <div className="p-5 sm:p-8 lg:p-10">
        {unlocked ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
              <div className="space-y-4 lg:col-span-7">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-sage-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-sage)]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Ballpark Unlocked{referenceId ? ` · Ref ${referenceId}` : ""}
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    <strong className="font-semibold text-[var(--color-text)]">
                      {estimate.propertyLabel} ({carpetArea} sq. ft.)
                    </strong>{" "}
                    · {estimate.scopeLabel} · {estimate.tierLabel} Finish
                  </p>
                  <p className="mt-2 font-heading text-4xl font-semibold text-[var(--color-text)] sm:text-5xl">
                    {formatLakhs(estimate.lowLakhs)} –{" "}
                    {formatLakhs(estimate.highLakhs)}
                  </p>
                  <p className="mt-1.5 text-xs text-[var(--color-text-subtle)]">
                    Approx. {formatLakhsExact(estimate.lowLakhs)} to{" "}
                    {formatLakhsExact(estimate.highLakhs)} (excl. GST) ·
                    Timeline:{" "}
                    <span className="font-medium text-[var(--color-text)]">
                      {estimate.timelineLabel}
                    </span>
                  </p>
                </div>

                {estimate.customItemsSummary.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {estimate.customItemsSummary.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 text-xs font-medium text-[var(--color-text)]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <a
                    href={buildWhatsAppUrl(whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[var(--color-sage)] px-5 py-3 text-sm font-medium text-[var(--color-bg)] transition-colors hover:bg-[var(--color-sage-hover)]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Send Package on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 py-3 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-muted)]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Edit Package
                  </button>
                </div>

                {providerMode === "google_sheets" && (
                  <p className="text-xs text-[var(--color-sage)]">
                    Saved directly with our Pune engineering team — we&apos;ll
                    reach out with your itemized BOQ!
                  </p>
                )}
              </div>

              {/* Itemized Breakdown */}
              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 lg:col-span-5">
                <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-text-subtle)]">
                  Category Breakdown
                </h4>
                <ul className="mt-4 divide-y divide-[var(--color-border)]">
                  {estimate.breakdown.map((row) => (
                    <li
                      key={row.label}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm"
                    >
                      <span className="text-[var(--color-text-muted)]">
                        {row.label}
                      </span>
                      <span className="shrink-0 font-medium text-[var(--color-text)]">
                        {formatLakhs(row.lowLakhs)} –{" "}
                        {formatLakhs(row.highLakhs)}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[11px] leading-relaxed text-[var(--color-text-subtle)]">
                  Starter packages begin at ₹4 Lakhs. Final quote is locked in a
                  transparent BOQ after our free site visit.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Step 1: Property Type */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
                    Select your property type
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    Starter dream homes from <strong>₹4 Lakhs*</strong>.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {PROPERTY_TYPES.map((option) => {
                    const active = propertyType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handlePropertySelect(option.id)}
                        className={`cursor-pointer rounded-lg border p-5 text-left transition-colors ${
                          active
                            ? "border-[var(--color-sage)] bg-[var(--color-sage-soft)]/50"
                            : "border-[var(--color-border)] bg-[var(--color-surface)]/50 hover:border-[var(--color-border-strong)]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-heading text-xl font-semibold text-[var(--color-text)]">
                            {option.label}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? "border-[var(--color-sage)] bg-[var(--color-sage)] text-[var(--color-bg)]"
                                : "border-[var(--color-border-strong)] bg-[var(--color-bg)]"
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className="text-xs text-[var(--color-text-muted)]">
                            {option.subtitle}
                          </span>
                          <span className="rounded bg-[var(--color-accent-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--color-accent-text)]">
                            {option.startingTag}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Carpet Area Slider */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
                    Approximate carpet area?
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    Slide to match your floorplan (you can also customize exact
                    rooms next).
                  </p>
                </div>

                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <label
                      htmlFor="carpet-area-slider"
                      className="text-sm font-medium text-[var(--color-text-muted)]"
                    >
                      {currentProperty.label}
                    </label>
                    <output
                      htmlFor="carpet-area-slider"
                      className="font-heading text-4xl font-semibold text-[var(--color-text)]"
                    >
                      {carpetArea.toLocaleString("en-IN")}{" "}
                      <span className="font-sans text-sm font-normal text-[var(--color-text-muted)]">
                        sq. ft.
                      </span>
                    </output>
                  </div>

                  <input
                    id="carpet-area-slider"
                    type="range"
                    min={currentProperty.minArea}
                    max={currentProperty.maxArea}
                    step={20}
                    value={carpetArea}
                    onChange={(e) => setCarpetArea(Number(e.target.value))}
                    className="dheera-slider mt-6"
                  />

                  <div className="mt-2 flex justify-between text-xs text-[var(--color-text-subtle)]">
                    <span>{currentProperty.minArea} sq. ft.</span>
                    <span>{currentProperty.maxArea} sq. ft.</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Scope + CUSTOM MULTI-AREA PACKAGE BUILDER */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
                    Which spaces would you like us to design?
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    Pick a ready package or select{" "}
                    <strong className="text-[var(--color-text)]">
                      Build Custom Package
                    </strong>{" "}
                    to mix multiple areas of your home.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SCOPE_OPTIONS.map((option) => {
                    const active = scope === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          setScope(option.id);
                          setErrors((prev) => ({ ...prev, custom: undefined }));
                        }}
                        data-cursor={option.id === "custom" ? "Build" : ""}
                        className={`flex cursor-pointer flex-col rounded-lg border p-5 text-left transition-colors ${
                          active
                            ? "border-[var(--color-sage)] bg-[var(--color-sage-soft)]/50"
                            : "border-[var(--color-border)] bg-[var(--color-surface)]/50 hover:border-[var(--color-border-strong)]"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-heading text-xl font-semibold text-[var(--color-text)]">
                              {option.label}
                            </span>
                            {option.badge && (
                              <span className="rounded-full bg-[var(--color-accent-soft)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-accent-text)]">
                                {option.badge}
                              </span>
                            )}
                          </div>
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? "border-[var(--color-sage)] bg-[var(--color-sage)] text-[var(--color-bg)]"
                                : "border-[var(--color-border-strong)] bg-[var(--color-bg)]"
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs text-[var(--color-text-muted)]">
                          {option.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Custom Multi-Area Home Package Builder */}
                {scope === "custom" && (
                  <div className="space-y-4 rounded-xl border border-[var(--color-sage)]/30 bg-[var(--color-surface)] p-4 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-sage)]">
                          Custom Package Builder
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)]">
                          Tap areas to add/remove and adjust quantities for your
                          enquiry.
                        </p>
                      </div>
                      <span className="rounded-full bg-[var(--color-sage)] px-3 py-1 text-xs font-semibold text-[var(--color-bg)]">
                        {selectedCustomCount} selected
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {CUSTOM_AREA_ITEMS.map((item) => {
                        const qty = customAreas[item.id] || 0;
                        const active = qty > 0;
                        return (
                          <div
                            key={item.id}
                            className={`flex flex-col justify-between rounded-lg border p-3.5 transition-colors ${
                              active
                                ? "border-[var(--color-sage)] bg-[var(--color-bg)]"
                                : "border-[var(--color-border)] bg-[var(--color-bg)]/60"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => toggleCustomArea(item.id)}
                                className="flex flex-1 cursor-pointer items-start gap-2.5 text-left"
                              >
                                <span
                                  aria-hidden="true"
                                  className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border ${
                                    active
                                      ? "border-[var(--color-sage)] bg-[var(--color-sage)] text-[var(--color-bg)]"
                                      : "border-[var(--color-border-strong)] bg-[var(--color-surface)]"
                                  }`}
                                >
                                  {active && <Check className="h-3 w-3" />}
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold leading-tight text-[var(--color-text)]">
                                    {item.label}
                                  </span>
                                  <span className="mt-0.5 block text-[11px] text-[var(--color-text-subtle)]">
                                    {item.tag}
                                  </span>
                                </span>
                              </button>
                            </div>

                            {active && item.allowMultiple && (
                              <div className="mt-3 flex items-center justify-between border-t border-[var(--color-border)] pt-2">
                                <span className="text-[11px] font-medium text-[var(--color-text-muted)]">
                                  Qty ({item.unitLabel}s)
                                </span>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    aria-label={`Decrease ${item.label}`}
                                    onClick={() => adjustCustomAreaQty(item.id, -1)}
                                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="w-4 text-center text-xs font-semibold text-[var(--color-text)]">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    aria-label={`Increase ${item.label}`}
                                    onClick={() => adjustCustomAreaQty(item.id, 1)}
                                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {errors.custom && (
                      <p className="text-xs font-medium text-red-700" role="alert">
                        {errors.custom}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Finish Tier */}
            {step === 4 && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
                    Choose your finish tier
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    Every tier uses climate-conscious materials for Pune homes.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {FINISH_TIERS.map((tier) => {
                    const active = finishTier === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setFinishTier(tier.id)}
                        className={`flex cursor-pointer flex-col rounded-lg border p-5 text-left transition-colors ${
                          active
                            ? "border-[var(--color-sage)] bg-[var(--color-sage-soft)]/50"
                            : "border-[var(--color-border)] bg-[var(--color-surface)]/50 hover:border-[var(--color-border-strong)]"
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="font-heading text-2xl font-semibold text-[var(--color-text)]">
                            {tier.label}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              active
                                ? "border-[var(--color-sage)] bg-[var(--color-sage)] text-[var(--color-bg)]"
                                : "border-[var(--color-border-strong)] bg-[var(--color-bg)]"
                            }`}
                          >
                            {active && <Check className="h-3 w-3" />}
                          </span>
                        </div>
                        {tier.badge && (
                          <span className="mt-1.5 inline-flex w-fit rounded-full bg-[var(--color-accent-soft)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-accent-text)]">
                            {tier.badge}
                          </span>
                        )}
                        <p className="mt-2 text-xs text-[var(--color-text-muted)]">
                          {tier.subtitle}
                        </p>
                        <ul className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-3 text-xs text-[var(--color-text)]">
                          {tier.specs.map((spec) => (
                            <li key={spec} className="flex items-start gap-2">
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent-text)]"
                                aria-hidden="true"
                              />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 5: Unlock Estimate Form */}
            {step === 5 && (
              <form
                onSubmit={handleUnlockEstimate}
                noValidate
                className="space-y-5"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-heading text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
                      Unlock your instant Pune estimate
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                      Instant ballpark in ₹ Lakhs + breakdown sent directly to
                      our engineering team.
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-muted)]">
                    <Lock className="h-3.5 w-3.5 text-[var(--color-accent-text)]" aria-hidden="true" />
                    No spam · Free BOQ call
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div>
                    <label
                      htmlFor="est-name"
                      className="mb-1.5 block text-xs font-medium text-[var(--color-text)]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="est-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rohan Kulkarni"
                      className="w-full rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)]/40 px-3.5 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)]/70"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="est-mobile"
                      className="mb-1.5 block text-xs font-medium text-[var(--color-text)]"
                    >
                      Indian Mobile Number *
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center rounded-l-md border border-r-0 border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 text-sm text-[var(--color-text-muted)]">
                        +91
                      </span>
                      <input
                        id="est-mobile"
                        name="tel"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="98XXX XXXXX"
                        className="w-full rounded-r-md border border-[var(--color-border-strong)] bg-[var(--color-surface)]/40 px-3.5 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)]/70"
                      />
                    </div>
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-red-700" role="alert">
                        {errors.mobile}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="est-email"
                      className="mb-1.5 block text-xs font-medium text-[var(--color-text)]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="est-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)]/40 px-3.5 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)]/70"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {errors.submit && (
                  <p className="text-xs text-red-700" role="alert">
                    {errors.submit}
                  </p>
                )}

                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md border border-[var(--color-border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-surface)]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--color-sage)] px-6 py-3 text-sm font-medium text-[var(--color-bg)] transition-colors hover:bg-[var(--color-sage-hover)] disabled:cursor-wait disabled:opacity-75"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : null}
                    {submitting
                      ? "Preparing Estimate..."
                      : "Reveal My Ballpark Estimate"}
                    {!submitting && (
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* Navigation Footer (Steps 1–4) */}
            {step < TOTAL_STEPS && (
              <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-5">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  disabled={step === 1}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[var(--color-border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[var(--color-sage)] px-6 py-2.5 text-sm font-medium text-[var(--color-bg)] transition-colors hover:bg-[var(--color-sage-hover)]"
                >
                  {step === 4 ? "Unlock Estimate" : "Next Step"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      </div>
    </>
  );
}
