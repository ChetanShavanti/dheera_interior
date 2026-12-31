import { SITE_CONFIG } from "@/lib/site-config";
import { FAQ_ITEMS, SERVICES } from "@/data/content";

export function StructuredData() {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE_CONFIG.siteUrl}/#business`,
    name: SITE_CONFIG.legalName,
    alternateName: SITE_CONFIG.brandName,
    description:
      "Make your dream home in ₹4 Lakhs. Turnkey home interior design studio in Pune & PCMC co-founded by Civil Engineers from Pimpri Chinchwad College of Engineering (PCCOE), backed by a dedicated in-house execution team.",
    url: SITE_CONFIG.siteUrl,
    sameAs: [SITE_CONFIG.instagramUrl],
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    priceRange: "₹4L–₹25L+",
    image: `${SITE_CONFIG.siteUrl}/images/hero.jpg`,
    founder: [
      {
        "@type": "Person",
        jobTitle: "Co-Founder & Civil Engineer",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Pimpri Chinchwad College of Engineering (PCCOE), Pune",
        },
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Baner–Pashan Link Road, Baner",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411045",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 18.559,
      longitude: 73.7868,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Pune" },
      { "@type": "City", name: "Pimpri-Chinchwad" },
      ...SITE_CONFIG.serviceAreas.map((area) => ({
        "@type": "Place",
        name: `${area}, Pune, Maharashtra`,
      })),
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Dheera Interior Design Services in Pune & PCMC",
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        provider: {
          "@id": `${SITE_CONFIG.siteUrl}/#business`,
        },
        areaServed: "Pune and Pimpri-Chinchwad, Maharashtra",
      },
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.siteUrl },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_CONFIG.siteUrl}/services` },
      { "@type": "ListItem", position: 3, name: "Before & After Library", item: `${SITE_CONFIG.siteUrl}/projects` },
      { "@type": "ListItem", position: 4, name: "Cost Estimator", item: `${SITE_CONFIG.siteUrl}/estimator` },
      { "@type": "ListItem", position: 5, name: "About Us", item: `${SITE_CONFIG.siteUrl}/about` },
      { "@type": "ListItem", position: 6, name: "Contact", item: `${SITE_CONFIG.siteUrl}/contact` },
    ],
  };

  return (
    <>
      {[businessSchema, serviceSchema, faqSchema, breadcrumbSchema].map(
        (schema, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        )
      )}
    </>
  );
}
