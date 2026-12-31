export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  highlights: string[];
  startingGuide: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}

export interface ConceptItem {
  id: string;
  title: string;
  category: "Living Room" | "Modular Kitchen" | "Master Bedroom" | "Compact 2BHK";
  style: string;
  idealArea: string;
  timeline: string;
  startingPrice: string;
  palette: string[];
  description: string;
  image: string;
  imageAlt: string;
}

export interface BeforeAfterItem {
  id: string;
  label: string;
  title: string;
  priceTag: string;
  timeline: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  width: number;
  height: number;
  highlights: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Cost & Budget" | "Timeline & Process" | "Materials & Climate" | "Service Areas";
}

export interface LocalityGuide {
  locality: string;
  commonConfigs: string;
  typicalBudget: string;
  studioNotes: string;
}

export const FLASHY_PRICE_PACKAGES = [
  {
    badge: "Most Popular",
    title: "Dream Home Starter",
    price: "₹4 Lakhs",
    suffix: "onwards",
    subtitle: "Smart modular essentials · Zero clutter",
    features: ["Modular Kitchen", "Wardrobes", "TV Console & Lights"],
    highlight: true,
  },
  {
    badge: "2BHK Turnkey",
    title: "Full 2BHK Interiors",
    price: "₹5.5 Lakhs",
    suffix: "onwards",
    subtitle: "End-to-end handover in 7–9 weeks",
    features: ["Kitchen + 2 Wardrobes", "Living + Ceiling", "Painting & BOQ"],
    highlight: false,
  },
  {
    badge: "Monsoon-Ready",
    title: "Modular Kitchen",
    price: "₹1.6 Lakhs",
    suffix: "onwards",
    subtitle: "BWP marine ply & soft-close hardware",
    features: ["Wet-Zone BWP Ply", "Tandem Drawers", "Chimney & Quartz Prep"],
    highlight: false,
  },
  {
    badge: "Zero Wasted Space",
    title: "Wardrobes & Lofts",
    price: "₹85,000",
    suffix: "per unit",
    subtitle: "Floor-to-ceiling factory precision",
    features: ["Sliding / Hinged", "Loft Integration", "Custom Internals"],
    highlight: false,
  },
] as const;

export const WHY_INTERIORS_MATTER = [
  {
    stat: "+30%",
    title: "More Usable Space",
    line: "Floor-to-ceiling storage eliminates cramped rooms.",
  },
  {
    stat: "20%",
    title: "Higher Rental & Resale",
    line: "Thoughtful Pune flats lease faster & value higher.",
  },
  {
    stat: "10+ Yrs",
    title: "Monsoon Durability",
    line: "Engineered BWP & HDHMR stops swelling & seepage.",
  },
  {
    stat: "Zero",
    title: "Daily Clutter Stress",
    line: "Calm light & ergonomic flow built around your routine.",
  },
] as const;

export const WHY_TRUST_US = [
  {
    title: "PCCOE Civil Engineer Co-Founders",
    line: "Built by Civil Engineers from Pimpri Chinchwad College of Engineering — real structural, drainage & waterproofing rigor.",
  },
  {
    title: "In-House Professional Team",
    line: "Dedicated designers, 3D artists, modular installers, electricians, painters & site leads under one roof.",
  },
  {
    title: "Locked Itemized BOQ",
    line: "Every board grade, brand & rupee written upfront — zero surprise add-ons mid-project.",
  },
  {
    title: "3D Before Site Work",
    line: "See your finished Pune home in photorealistic 3D before cutting a single sheet.",
  },
] as const;

export const TEAM_ACTIVITIES = [
  { role: "Co-Founders (PCCOE)", scope: "Civil Engineering, Planning & Quality Control" },
  { role: "Interior Designers", scope: "Space Layouts, Materials & 3D Visualization" },
  { role: "Modular Factory Team", scope: "Precision Edge-Banding & Carpentry" },
  { role: "Site Execution Crew", scope: "False Ceiling, Electrical, Plumbing & Paint" },
  { role: "Dedicated Supervisors", scope: "Weekly Updates & 40-Point Handover Check" },
] as const;

export const BEFORE_AFTER_LIBRARY: BeforeAfterItem[] = [
  {
    id: "living-room",
    label: "Living Room",
    title: "Alabaster & Fluted Teak Living",
    priceTag: "From ₹1.4 L",
    timeline: "4 Weeks",
    beforeSrc: "/images/before-space.jpg",
    afterSrc: "/images/after-space.jpg",
    beforeAlt:
      "Unfurnished bare-shell Pune apartment living room with primed walls and empty balcony opening",
    afterAlt:
      "Transformed warm minimalist living room with fluted teak TV wall, curved sofa, and cove lighting",
    width: 1344,
    height: 756,
    highlights: ["Fluted Teak TV Wall", "Cove False Ceiling", "Sheer Linen Drapery"],
  },
  {
    id: "modular-kitchen",
    label: "Modular Kitchen",
    title: "Sage & Oak L-Shaped Kitchen",
    priceTag: "From ₹1.6 L",
    timeline: "4–5 Weeks",
    beforeSrc: "/images/before-kitchen.jpg",
    afterSrc: "/images/concept-kitchen.jpg",
    beforeAlt:
      "Empty bare-shell apartment kitchen with exposed plumbing stub-out pipes and plain walls",
    afterAlt:
      "Finished handleless L-shaped modular kitchen in sage-grey and fluted oak with quartz counter",
    width: 1152,
    height: 864,
    highlights: ["BWP Waterproof Carcass", "Quartz Counter", "Under-Cabinet LEDs"],
  },
  {
    id: "master-bedroom",
    label: "Master Bedroom",
    title: "Quiet Linen Suite",
    priceTag: "From ₹1.8 L",
    timeline: "5 Weeks",
    beforeSrc: "/images/before-bedroom.jpg",
    afterSrc: "/images/concept-bedroom.jpg",
    beforeAlt:
      "Empty unfurnished apartment bedroom with plain plastered walls and bare vitrified floor",
    afterAlt:
      "Finished warm minimalist master bedroom with sliding wardrobe, linen headboard, and brass sconces",
    width: 1152,
    height: 864,
    highlights: ["Full-Height Wardrobe", "Upholstered Headboard", "Warm Brass Sconces"],
  },
  {
    id: "compact-2bhk",
    label: "Compact 2BHK",
    title: "Space-Smart Dining & Foyer",
    priceTag: "From ₹4 L Full",
    timeline: "7 Weeks",
    beforeSrc: "/images/before-2bhk.jpg",
    afterSrc: "/images/concept-2bhk.jpg",
    beforeAlt:
      "Empty bare-shell compact 2BHK living and dining room with plain walls and open doorway",
    afterAlt:
      "Finished compact 2BHK living and dining area with floating teak bench and fluted glass partition",
    width: 1152,
    height: 864,
    highlights: ["Fluted Glass Partition", "Floating Dining Bench", "Zero Dead Corners"],
  },
  {
    id: "dining-foyer",
    label: "Dining & Foyer",
    title: "Oak Dining & Slatted Foyer",
    priceTag: "From ₹55,000",
    timeline: "3 Weeks",
    beforeSrc: "/images/before-dining.jpg",
    afterSrc: "/images/after-dining.jpg",
    beforeAlt:
      "Empty bare-shell Pune apartment dining and foyer area with plain primed walls",
    afterAlt:
      "Finished warm minimalist dining room with oak 4-seater table, floating crockery sideboard, and arched foyer mirror",
    width: 1152,
    height: 864,
    highlights: ["Floating Crockery Unit", "Arched Foyer Mirror", "Slatted Shoe Console"],
  },
  {
    id: "study-bedroom",
    label: "Kids / Study",
    title: "Smart Study & Guest Suite",
    priceTag: "From ₹80,000",
    timeline: "4 Weeks",
    beforeSrc: "/images/before-study.jpg",
    afterSrc: "/images/after-study.jpg",
    beforeAlt:
      "Empty bare-shell Pune 3BHK kids bedroom with plain walls and bare vitrified tiles",
    afterAlt:
      "Finished warm minimalist kids and study room with fluted oak desk, floating shelves, storage bed, and corner wardrobe",
    width: 1152,
    height: 864,
    highlights: ["Window Study Desk", "Storage Platform Bed", "Corner Wardrobe"],
  },
  {
    id: "balcony-makeover",
    label: "Balcony",
    title: "Teak Deck Morning Balcony",
    priceTag: "From ₹35,000",
    timeline: "2 Weeks",
    beforeSrc: "/images/before-balcony.jpg",
    afterSrc: "/images/after-balcony.jpg",
    beforeAlt:
      "Bare empty builder-grade Pune apartment balcony with grey tiles and empty railing",
    afterAlt:
      "Transformed cozy balcony with interlocking teak deck tiles, wooden bench, terracotta planters, and brass sconce",
    width: 1152,
    height: 864,
    highlights: ["Interlocking Teak Deck", "Built-In Bench", "Vertical Planter Wall"],
  },
  {
    id: "bathroom-vanity",
    label: "Bathroom Vanity",
    title: "Fluted Oak Wash Sanctuary",
    priceTag: "From ₹25,000",
    timeline: "2 Weeks",
    beforeSrc: "/images/before-bathroom.jpg",
    afterSrc: "/images/after-bathroom.jpg",
    beforeAlt:
      "Empty bare-shell Pune bathroom wall with matte builder tiles and exposed plumbing pipes",
    afterAlt:
      "Finished warm minimalist bathroom vanity with fluted oak BWP cabinet, quartz top, brass faucet, and backlit arched mirror",
    width: 1152,
    height: 864,
    highlights: ["BWP Waterproof Vanity", "Backlit Arched Mirror", "Brushed Brass Faucet"],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "full-home",
    title: "Full Home Interiors (Starter / 2BHK / 3BHK)",
    shortTitle: "Full Home Interiors",
    description:
      "Turnkey planning, modular carpentry, false ceiling, lights & painting tailored to Pune flats.",
    highlights: [
      "Dream Home starter packages from ₹4 Lakhs",
      "Engineer-supervised execution & waterproofing",
      "Single dedicated lead from 3D to handover",
    ],
    startingGuide: "From ₹4 L",
    image: "/images/hero.jpg",
    imageWidth: 1344,
    imageHeight: 756,
    imageAlt:
      "Warm minimalist 3BHK living and dining room in Pune with alabaster limewash walls, fluted teak panelling, and sheer linen curtains",
  },
  {
    id: "modular-kitchens",
    title: "Modular Kitchens",
    shortTitle: "Modular Kitchens",
    description:
      "Monsoon-ready L-shaped, parallel & island kitchens engineered for heavy Indian cooking.",
    highlights: [
      "Waterproof BWP carcass around sink & wet zones",
      "Soft-close tandem drawers & corner units",
      "Ducted chimney routing & quartz prep",
    ],
    startingGuide: "From ₹1.6 L",
    image: "/images/concept-kitchen.jpg",
    imageWidth: 1152,
    imageHeight: 864,
    imageAlt:
      "Handleless L-shaped modular kitchen with soft sage-grey and fluted oak matte cabinets, quartz backsplash, and warm under-cabinet lighting",
  },
  {
    id: "wardrobes-storage",
    title: "Wardrobes & Storage",
    shortTitle: "Wardrobes & Storage",
    description:
      "Floor-to-ceiling hinged & sliding wardrobes, lofts, dresser alcoves & foyer units.",
    highlights: [
      "Zero-gap loft integration for max storage",
      "Matte laminate, PU, fluted glass & veneer",
      "Custom internal organizers & drawers",
    ],
    startingGuide: "From ₹85,000",
    image: "/images/service-wardrobe.jpg",
    imageWidth: 1152,
    imageHeight: 864,
    imageAlt:
      "Custom floor-to-ceiling taupe matte wardrobe with recessed fluted teak handles and integrated arched LED dressing alcove",
  },
  {
    id: "turnkey-3d",
    title: "Turnkey Execution & 3D Visualization",
    shortTitle: "Turnkey & 3D Design",
    description:
      "Photorealistic 3D views, working drawings, locked BOQs & factory-pressed modules.",
    highlights: [
      "Approve every finish in 3D before work starts",
      "Transparent line-by-line BOQ pricing",
      "40-point civil & quality inspection at handover",
    ],
    startingGuide: "Included in turnkey",
    image: "/images/after-space.jpg",
    imageWidth: 1344,
    imageHeight: 756,
    imageAlt:
      "Finished warm minimalist living room showing fluted teak TV wall, gypsum cove ceiling, and travertine coffee table",
  },
];

export const SIGNATURE_CONCEPTS: ConceptItem[] = [
  {
    id: "deccan-calm-living",
    title: "The Alabaster Courtyard",
    category: "Living Room",
    style: "Warm Minimalist",
    idealArea: "280–420 sq. ft.",
    timeline: "4 Weeks",
    startingPrice: "From ₹1.4 L",
    palette: ["Limewash", "Fluted Teak", "Travertine", "Clay Linen"],
    description:
      "Curved cream sofa, fluted teak media wall & breathable linen drapery built for Pune sunlight.",
    image: "/images/concept-living.jpg",
    imageAlt:
      "Warm minimalist living room concept with beige linen L-sofa, terracotta cushions, travertine table, and fluted teak console",
  },
  {
    id: "monsoon-sage-kitchen",
    title: "Sage & Oak Culinary Studio",
    category: "Modular Kitchen",
    style: "Monsoon-Ready",
    idealArea: "95–150 sq. ft.",
    timeline: "4–5 Weeks",
    startingPrice: "From ₹1.6 L",
    palette: ["Muted Sage", "Fluted Oak", "Quartz", "Brushed Brass"],
    description:
      "Handleless L-shaped Indian kitchen with BWP wet-zone carcass & sleek breakfast ledge.",
    image: "/images/concept-kitchen.jpg",
    imageAlt:
      "Contemporary L-shaped modular kitchen concept in muted sage-grey and fluted oak with quartz counters",
  },
  {
    id: "linen-sanctuary-bedroom",
    title: "The Quiet Linen Suite",
    category: "Master Bedroom",
    style: "Soft Architectural",
    idealArea: "150–210 sq. ft.",
    timeline: "5 Weeks",
    startingPrice: "From ₹1.8 L",
    palette: ["Sand Linen", "Natural Oak", "Limewash", "Brass"],
    description:
      "Full-height sliding wardrobe, upholstered headboard & concealed bedside lighting.",
    image: "/images/concept-bedroom.jpg",
    imageAlt:
      "Master bedroom concept with floor-to-ceiling sliding wardrobe, sand linen headboard, terracotta throw, and brass sconces",
  },
  {
    id: "baner-compact-2bhk",
    title: "Breezy Compact 2BHK",
    category: "Compact 2BHK",
    style: "Space-Smart",
    idealArea: "650–860 sq. ft.",
    timeline: "7 Weeks",
    startingPrice: "From ₹4 L*",
    palette: ["Warm Plaster", "Teak", "Fluted Glass", "Oatmeal"],
    description:
      "Tailored for Baner, Wakad & Ravet apartments with floating dining bench & smart foyer storage.",
    image: "/images/concept-2bhk.jpg",
    imageAlt:
      "Compact 2BHK apartment concept featuring built-in floating teak dining bench and fluted glass foyer partition",
  },
];

export const CONCEPT_FILTERS = [
  "All",
  "Living Room",
  "Modular Kitchen",
  "Master Bedroom",
  "Compact 2BHK",
] as const;

export type ConceptFilter = (typeof CONCEPT_FILTERS)[number];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Site Visit",
    duration: "Week 1",
    description: "Laser measurements, seepage check & budget brief.",
    deliverable: "Site Brief & Ballpark",
  },
  {
    step: "02",
    title: "2D & 3D Design",
    duration: "Weeks 2–3",
    description: "Smart layouts & photorealistic renders before spend.",
    deliverable: "Approved 3D Deck",
  },
  {
    step: "03",
    title: "Material Lock",
    duration: "Week 4",
    description: "Touch-and-feel finishes with itemized locked BOQ.",
    deliverable: "Signed Final BOQ",
  },
  {
    step: "04",
    title: "Build & Execute",
    duration: "Weeks 5–9",
    description: "Factory modulars + ceiling, lights & paint in parallel.",
    deliverable: "Weekly Photo Updates",
  },
  {
    step: "05",
    title: "40-Point Handover",
    duration: "Week 10",
    description: "Engineer-checked hinges, seals, lights & zero snags.",
    deliverable: "Keys-Ready Handover",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "dream-home-4-lakhs",
    category: "Cost & Budget",
    question: "Can I really make my dream home interiors in ₹4 Lakhs in Pune?",
    answer:
      "Yes. Dheera’s ₹4 Lakh starter package covers essential modular needs for compact 1BHK/2BHK homes—such as a laminated BWR/HDHMR modular kitchen, bedroom wardrobe, and TV console—or you can use our Custom Package Builder to pick exact rooms matching your budget.",
  },
  {
    id: "who-are-founders",
    category: "Timeline & Process",
    question: "Who is behind Dheera Interiors?",
    answer:
      "Dheera is co-founded by Civil Engineers graduated from Pimpri Chinchwad College of Engineering (PCCOE), Pune. Our in-house professional team manages space planning, 3D renders, factory carpentry, electrical, false ceiling, painting, and engineer-supervised quality checks under one roof.",
  },
  {
    id: "cost-2bhk-3bhk-pune",
    category: "Cost & Budget",
    question: "How much do full 2BHK and 3BHK interiors cost in Pune?",
    answer:
      "Full-home turnkey packages in Pune and PCMC start from ₹4 Lakhs for essential starter scopes, ₹5.5 Lakhs to ₹11 Lakhs for 2BHK apartments, and ₹8.5 Lakhs to ₹19 Lakhs for 3BHK residences depending on carpet area, BWP/HDHMR material grades, and finish tiers.",
  },
  {
    id: "bwp-vs-hdhmr-kitchen",
    category: "Materials & Climate",
    question: "BWP plywood vs HDHMR for modular kitchens in Pune's climate?",
    answer:
      "For Pune's monsoon humidity and Indian wet cooking, BWP (Boiling Water Proof) marine plywood is best for under-sink base carcasses and wet utility cabinets. HDHMR boards work superbly for overhead cabinets and painted PU or acrylic shutters with crisp, warp-resistant edges.",
  },
  {
    id: "turnkey-timeline",
    category: "Timeline & Process",
    question: "What is the typical timeline for turnkey home interiors?",
    answer:
      "Starter and kitchen-plus-wardrobe scopes complete in 4 to 6 weeks after design sign-off. A turnkey 2BHK takes 7 to 9 weeks, while a 3BHK apartment takes 9 to 12 weeks—with factory production and on-site civil/electrical work running in parallel.",
  },
  {
    id: "areas-served",
    category: "Service Areas",
    question: "Which areas in Pune and PCMC does Dheera serve?",
    answer:
      "Dheera serves Baner, Balewadi, Aundh, Kothrud, Pashan, Wakad, Hinjewadi, Pimple Saudagar, Ravet, Viman Nagar, Kharadi, and Pimpri-Chinchwad. Site visits, laser measurements, and ongoing supervision are coordinated directly by our engineering team across Pune and PCMC.",
  },
];

export const PUNE_LOCALITY_GUIDES: LocalityGuide[] = [
  {
    locality: "Baner, Balewadi & Aundh",
    commonConfigs: "2BHK, 3BHK & Duplexes",
    typicalBudget: "₹5.5 L – ₹22 L",
    studioNotes: "Warm veneers, balcony shading & study niches.",
  },
  {
    locality: "Wakad, Hinjewadi & Ravet",
    commonConfigs: "Starter, 2BHK & 3BHK",
    typicalBudget: "₹4 L – ₹15 L",
    studioNotes: "Space-smart storage & monsoon-proof kitchens.",
  },
  {
    locality: "Kothrud & Pashan",
    commonConfigs: "2BHK, 3BHK & Renovations",
    typicalBudget: "₹6 L – ₹19 L",
    studioNotes: "Teak accents, crockery units & natural light.",
  },
  {
    locality: "Viman Nagar & Kharadi",
    commonConfigs: "2BHK & 3BHK",
    typicalBudget: "₹5.5 L – ₹20 L",
    studioNotes: "Low-maintenance matte PU & acrylic finishes.",
  },
  {
    locality: "Pimpri-Chinchwad (PCMC)",
    commonConfigs: "1BHK, 2BHK, 3BHK & Row Houses",
    typicalBudget: "₹4 L – ₹16 L",
    studioNotes: "Fast turnaround supervised by PCCOE engineers.",
  },
];
