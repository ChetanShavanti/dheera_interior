export type PropertyType = "1bhk_2bhk" | "2bhk" | "3bhk" | "4bhk_villa" | "commercial";
export type ScopeType = "full_home" | "kitchen_wardrobes" | "living_dining" | "custom";
export type FinishTier = "essential" | "premium" | "luxury";

export interface EstimatorOption<T extends string> {
  id: T;
  label: string;
  subtitle: string;
}

export interface CustomAreaItem {
  id: string;
  label: string;
  baseLakhs: number; // Base Essential cost in ₹ Lakhs per unit
  allowMultiple: boolean;
  unitLabel?: string;
  tag: string;
}

export const CUSTOM_AREA_ITEMS: CustomAreaItem[] = [
  {
    id: "modular_kitchen",
    label: "Modular Kitchen",
    baseLakhs: 1.6,
    allowMultiple: false,
    tag: "BWP + Soft-Close",
  },
  {
    id: "living_tv",
    label: "Living Room & TV Unit",
    baseLakhs: 0.75,
    allowMultiple: false,
    tag: "Console & Panelling",
  },
  {
    id: "wardrobe",
    label: "Wardrobe & Loft",
    baseLakhs: 0.85,
    allowMultiple: true,
    unitLabel: "wardrobe",
    tag: "Floor-to-Ceiling",
  },
  {
    id: "master_bedroom",
    label: "Master Bedroom Setup",
    baseLakhs: 0.95,
    allowMultiple: false,
    tag: "Bed, Backpanel & Side Tables",
  },
  {
    id: "kids_guest_bedroom",
    label: "Kids / Guest Bedroom",
    baseLakhs: 0.8,
    allowMultiple: true,
    unitLabel: "room",
    tag: "Bed + Study / Storage",
  },
  {
    id: "dining_foyer",
    label: "Dining & Foyer Unit",
    baseLakhs: 0.55,
    allowMultiple: false,
    tag: "Shoe Rack + Crockery",
  },
  {
    id: "false_ceiling",
    label: "False Ceiling & Lights",
    baseLakhs: 0.55,
    allowMultiple: true,
    unitLabel: "zone",
    tag: "Gypsum + Cove LEDs",
  },
  {
    id: "painting",
    label: "Painting & Textures",
    baseLakhs: 0.45,
    allowMultiple: false,
    tag: "Full Home Refresh",
  },
  {
    id: "pooja_unit",
    label: "Pooja / Mandir Unit",
    baseLakhs: 0.35,
    allowMultiple: false,
    tag: "Fluted / Backlit",
  },
  {
    id: "home_office",
    label: "Home Office / Study",
    baseLakhs: 0.45,
    allowMultiple: true,
    unitLabel: "desk",
    tag: "Ergonomic Wall Desk",
  },
  {
    id: "balcony",
    label: "Balcony Makeover",
    baseLakhs: 0.35,
    allowMultiple: true,
    unitLabel: "balcony",
    tag: "Deck + Planters + Light",
  },
  {
    id: "bathroom_vanity",
    label: "Bathroom Vanity & Mirror",
    baseLakhs: 0.25,
    allowMultiple: true,
    unitLabel: "bath",
    tag: "BWP Waterproof",
  },
];

export const PROPERTY_TYPES: Array<
  EstimatorOption<PropertyType> & {
    defaultArea: number;
    minArea: number;
    maxArea: number;
    multiplier: number;
    startingTag: string;
  }
> = [
  {
    id: "1bhk_2bhk",
    label: "Starter 1BHK / Compact",
    subtitle: "450–700 sq. ft.",
    defaultArea: 580,
    minArea: 380,
    maxArea: 800,
    multiplier: 0.92,
    startingTag: "From ₹4 L",
  },
  {
    id: "2bhk",
    label: "2BHK Apartment",
    subtitle: "650–1,050 sq. ft.",
    defaultArea: 820,
    minArea: 550,
    maxArea: 1200,
    multiplier: 1.0,
    startingTag: "From ₹5.5 L",
  },
  {
    id: "3bhk",
    label: "3BHK Apartment",
    subtitle: "950–1,600 sq. ft.",
    defaultArea: 1180,
    minArea: 850,
    maxArea: 1850,
    multiplier: 1.04,
    startingTag: "From ₹8.5 L",
  },
  {
    id: "4bhk_villa",
    label: "4BHK / Villa",
    subtitle: "Spacious homes & row houses",
    defaultArea: 2100,
    minArea: 1500,
    maxArea: 3800,
    multiplier: 1.08,
    startingTag: "From ₹15 L",
  },
  {
    id: "commercial",
    label: "Commercial / Studio",
    subtitle: "Offices, clinics & retail",
    defaultArea: 1000,
    minArea: 400,
    maxArea: 3000,
    multiplier: 1.12,
    startingTag: "Custom BOQ",
  },
];

export const SCOPE_OPTIONS: Array<
  EstimatorOption<ScopeType> & {
    baseRateShare: number;
    breakdown: Array<{ label: string; share: number }>;
    timelineBaseWeeks: number;
    badge?: string;
  }
> = [
  {
    id: "full_home",
    label: "Full Home Package",
    subtitle: "Kitchen, wardrobes, TV unit, ceiling, lights & paint",
    baseRateShare: 1.0,
    breakdown: [
      { label: "Modular Kitchen & Utility", share: 0.28 },
      { label: "Wardrobes & Lofts", share: 0.26 },
      { label: "Living, Dining & TV Console", share: 0.24 },
      { label: "False Ceiling, Lights & Paint", share: 0.22 },
    ],
    timelineBaseWeeks: 7,
    badge: "Most Popular",
  },
  {
    id: "kitchen_wardrobes",
    label: "Kitchen + Wardrobes",
    subtitle: "Core factory-finished modular carpentry",
    baseRateShare: 0.58,
    breakdown: [
      { label: "Modular Kitchen", share: 0.48 },
      { label: "Wardrobes & Lofts", share: 0.42 },
      { label: "Installation & Protection", share: 0.1 },
    ],
    timelineBaseWeeks: 5,
    badge: "Starts ₹4 L*",
  },
  {
    id: "living_dining",
    label: "Living + Dining",
    subtitle: "TV wall, foyer, dining storage & cove ceiling",
    baseRateShare: 0.4,
    breakdown: [
      { label: "TV Console & Wall Panelling", share: 0.36 },
      { label: "Foyer & Dining Storage", share: 0.28 },
      { label: "Ceiling, Lights & Paint", share: 0.36 },
    ],
    timelineBaseWeeks: 4,
  },
  {
    id: "custom",
    label: "Build Custom Package",
    subtitle: "Pick multiple areas of your home & set quantities",
    baseRateShare: 1.0,
    breakdown: [],
    timelineBaseWeeks: 4,
    badge: "Flexible",
  },
];

export const FINISH_TIERS: Array<
  EstimatorOption<FinishTier> & {
    ratePerSqFt: number;
    customMultiplier: number;
    specs: string[];
    badge?: string;
  }
> = [
  {
    id: "essential",
    label: "Essential",
    subtitle: "Smart starter package — durable & pocket-friendly",
    ratePerSqFt: 900,
    customMultiplier: 1.0,
    specs: [
      "BWR / HDHMR carcass + matte laminates",
      "Soft-close Ebco / Hettich hardware",
      "Clean lighting & emulsion finish",
    ],
    badge: "Starts ₹4 Lakhs",
  },
  {
    id: "premium",
    label: "Premium",
    subtitle: "Warm textures built for decades of Pune monsoons",
    ratePerSqFt: 1450,
    customMultiplier: 1.42,
    specs: [
      "BWP marine ply (wet zones) + HDHMR shutters",
      "Acrylic / matte PU + fluted wood accents",
      "Hettich / Häfele + quartz & cove lights",
    ],
    badge: "Best Value",
  },
  {
    id: "luxury",
    label: "Luxury",
    subtitle: "Architectural detailing, natural veneer & stone",
    ratePerSqFt: 2150,
    customMultiplier: 1.98,
    specs: [
      "Natural teak veneer, PU & limewash walls",
      "Blum / Häfele flagship + profile lighting",
      "Fluted glass, travertine & bespoke styling",
    ],
  },
];

export type CustomAreaSelections = Record<string, number>;

export interface EstimateResult {
  lowLakhs: number;
  highLakhs: number;
  midpointLakhs: number;
  timelineLabel: string;
  propertyLabel: string;
  scopeLabel: string;
  tierLabel: string;
  customItemsSummary: string[];
  breakdown: Array<{ label: string; lowLakhs: number; highLakhs: number }>;
  summaryText: string;
}

function roundToQuarterTenth(value: number): number {
  return Math.round(value * 20) / 20;
}

export function formatLakhs(lakhs: number): string {
  return `₹${lakhs.toFixed(lakhs % 1 === 0 ? 1 : 2).replace(/\.?0+$/, (m) => (m.startsWith(".") ? "" : m))} L`;
}

export function formatLakhsExact(lakhs: number): string {
  return `₹${lakhs.toFixed(2)} Lakhs`;
}

export function calculateEstimate(
  propertyType: PropertyType,
  carpetArea: number,
  scope: ScopeType,
  finishTier: FinishTier,
  customAreas: CustomAreaSelections = {}
): EstimateResult {
  const property =
    PROPERTY_TYPES.find((p) => p.id === propertyType) || PROPERTY_TYPES[1];
  const scopeObj =
    SCOPE_OPTIONS.find((s) => s.id === scope) || SCOPE_OPTIONS[0];
  const tierObj =
    FINISH_TIERS.find((t) => t.id === finishTier) || FINISH_TIERS[0];

  const customEntries = CUSTOM_AREA_ITEMS.filter(
    (item) => (customAreas[item.id] || 0) > 0
  );
  const customItemsSummary = customEntries.map((item) => {
    const qty = customAreas[item.id] || 0;
    return qty > 1 ? `${item.label} ×${qty}` : item.label;
  });

  if (scope === "custom" && customEntries.length > 0) {
    const rawTotalLakhs = customEntries.reduce((sum, item) => {
      const qty = customAreas[item.id] || 0;
      return sum + item.baseLakhs * qty * tierObj.customMultiplier;
    }, 0);

    const lowLakhs = Math.max(0.5, roundToQuarterTenth(rawTotalLakhs * 0.93));
    const highLakhs = Math.max(lowLakhs + 0.25, roundToQuarterTenth(rawTotalLakhs * 1.1));
    const midpointLakhs = roundToQuarterTenth((lowLakhs + highLakhs) / 2);

    const totalUnits = customEntries.reduce(
      (sum, item) => sum + (customAreas[item.id] || 0),
      0
    );
    const minWeeks = Math.min(12, Math.max(3, 2 + Math.ceil(totalUnits * 0.9)));
    const maxWeeks = minWeeks + (finishTier === "luxury" ? 3 : 2);

    const breakdown = customEntries.map((item) => {
      const qty = customAreas[item.id] || 0;
      const itemBase = item.baseLakhs * qty * tierObj.customMultiplier;
      return {
        label: qty > 1 ? `${item.label} ×${qty}` : item.label,
        lowLakhs: Math.round(itemBase * 0.93 * 100) / 100,
        highLakhs: Math.round(itemBase * 1.1 * 100) / 100,
      };
    });

    const summaryText = `Custom Package (${customItemsSummary.join(", ")}) · ${property.label} (${carpetArea} sq. ft.) · ${tierObj.label} Finish — Est. ${formatLakhsExact(lowLakhs)} to ${formatLakhsExact(highLakhs)} (${minWeeks}–${maxWeeks} weeks)`;

    return {
      lowLakhs,
      highLakhs,
      midpointLakhs,
      timelineLabel: `${minWeeks}–${maxWeeks} Weeks`,
      propertyLabel: property.label,
      scopeLabel: `Custom Package (${customEntries.length} area${customEntries.length > 1 ? "s" : ""})`,
      tierLabel: tierObj.label,
      customItemsSummary,
      breakdown,
      summaryText,
    };
  }

  const baseRupees =
    carpetArea *
    tierObj.ratePerSqFt *
    scopeObj.baseRateShare *
    property.multiplier;

  // Honest starter floors starting from ₹4 Lakhs for full home/starter packages
  const floorRupees =
    scope === "full_home"
      ? 400000
      : scope === "kitchen_wardrobes"
        ? 300000
        : 200000;

  const adjusted = Math.max(baseRupees, floorRupees);
  const lowLakhs = roundToQuarterTenth((adjusted * 0.94) / 100000);
  const highLakhs = roundToQuarterTenth((adjusted * 1.12) / 100000);
  const midpointLakhs = roundToQuarterTenth((lowLakhs + highLakhs) / 2);

  const extraWeeks =
    propertyType === "4bhk_villa"
      ? 4
      : propertyType === "3bhk"
        ? 2
        : propertyType === "commercial"
          ? 2
          : 0;
  const minWeeks = scopeObj.timelineBaseWeeks + extraWeeks;
  const maxWeeks = minWeeks + (finishTier === "luxury" ? 3 : 2);

  const breakdown = scopeObj.breakdown.map((item) => ({
    label: item.label,
    lowLakhs: Math.round(lowLakhs * item.share * 100) / 100,
    highLakhs: Math.round(highLakhs * item.share * 100) / 100,
  }));

  const summaryText = `${property.label} (${carpetArea} sq. ft.) · ${scopeObj.label} · ${tierObj.label} Finish — Est. ${formatLakhsExact(lowLakhs)} to ${formatLakhsExact(highLakhs)} (${minWeeks}–${maxWeeks} weeks)`;

  return {
    lowLakhs,
    highLakhs,
    midpointLakhs,
    timelineLabel: `${minWeeks}–${maxWeeks} Weeks`,
    propertyLabel: property.label,
    scopeLabel: scopeObj.label,
    tierLabel: tierObj.label,
    customItemsSummary: [],
    breakdown,
    summaryText,
  };
}
