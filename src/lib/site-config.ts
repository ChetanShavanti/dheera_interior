export const SITE_CONFIG = {
  brandName: "Dheera",
  legalName: "Dheera Interiors Studio",
  tagline: "Thoughtful, Turnkey Home Interiors in Pune",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://dheerainteriors.in"
  ).replace(/\/$/, ""),
  phone: process.env.NEXT_PUBLIC_PHONE || "+917276894197",
  phoneDisplay: "+91 72768 94197",
  whatsappNumber: (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917276894197"
  ).replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_EMAIL || "hello@dheerainteriors.in",
  instagramHandle: "@dheera_home_decor",
  instagramUrl: "https://www.instagram.com/dheera_home_decor/",
  studioAddress: "Baner–Pashan Link Road, Baner, Pune, Maharashtra 411045",
  hours: "Tue – Sun, 10:00 AM – 7:00 PM IST",
  serviceAreas: [
    "Baner",
    "Balewadi",
    "Wakad",
    "Hinjewadi",
    "Kothrud",
    "Viman Nagar",
    "Kharadi",
    "Ravet",
    "Pimple Saudagar",
    "Aundh",
    "Pimpri-Chinchwad",
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Dheera! I am looking for turnkey home interior design in Pune/PCMC and would like to book a free consultation.";
