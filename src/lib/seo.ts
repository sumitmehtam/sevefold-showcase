import type { Metadata } from "next";

import { faqs, servicePageContent } from "@/lib/data";

export const siteConfig = {
  name: "RankAndCare",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://rankandcare.com",
  description:
    "Website maintenance, healthcare SEO, Google Business Profile optimization and AI automation for doctors, clinics and healthcare businesses.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@rankandcare.com",
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  // Public business details for the structured data. Leave unset to omit.
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  address: {
    streetAddress: process.env.NEXT_PUBLIC_ADDRESS_STREET || "",
    addressLocality: process.env.NEXT_PUBLIC_ADDRESS_CITY || "",
    addressRegion: process.env.NEXT_PUBLIC_ADDRESS_REGION || "",
    postalCode: process.env.NEXT_PUBLIC_ADDRESS_POSTAL_CODE || "",
    addressCountry: process.env.NEXT_PUBLIC_ADDRESS_COUNTRY || "",
  },
  // Public profiles (LinkedIn, Google Business Profile, directories) that
  // confirm this is the same business. Comma-separated in NEXT_PUBLIC_SAME_AS.
  sameAs: [
    process.env.NEXT_PUBLIC_LINKEDIN_URL,
    ...(process.env.NEXT_PUBLIC_SAME_AS || "").split(","),
  ]
    .map((link) => (link || "").trim())
    .filter((link, index, all) => link.startsWith("https://") && all.indexOf(link) === index),
};

export const markets = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "United Arab Emirates",
  "Singapore",
];

export function pageMetadata({
  title,
  description,
  path = "",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${siteConfig.url}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} healthcare growth partner`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/og-image.png`,
    description: siteConfig.description,
    serviceType: [
      "Healthcare SEO",
      "Website Maintenance",
      "AI Automation",
      "Google Business Profile Optimization",
      "Reputation Management",
    ],
    areaServed: markets,
    audience: {
      "@type": "Audience",
      audienceType: "Doctors, clinics, hospitals and healthcare practices",
    },
    image: `${siteConfig.url}/og-image.png`,
    email: siteConfig.email,
    ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
    ...(siteConfig.address.addressLocality || siteConfig.address.addressCountry
      ? {
          address: {
            "@type": "PostalAddress",
            ...Object.fromEntries(Object.entries(siteConfig.address).filter(([, value]) => value)),
          },
        }
      : {}),
    ...(siteConfig.sameAs.length > 0 ? { sameAs: siteConfig.sameAs } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.email,
      ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
      contactType: "sales",
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function serviceSchema(slug: keyof typeof servicePageContent) {
  const service = servicePageContent[slug];

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `${siteConfig.url}/${slug}`,
    serviceType: service.title,
    areaServed: markets,
    audience: {
      "@type": "Audience",
      audienceType: "Doctors, clinics, hospitals and healthcare practices",
    },
    provider: { "@type": "ProfessionalService", name: siteConfig.name, url: siteConfig.url },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.title} deliverables`,
      itemListElement: service.outcomes.map((outcome) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: outcome },
      })),
    },
  };
}
