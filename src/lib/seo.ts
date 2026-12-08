import type { Metadata } from "next";

export const siteConfig = {
  name: "RankAndCare",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://rankandcare.com",
  description:
    "Website maintenance, healthcare SEO, Google Business Profile optimization and AI automation for doctors, clinics and healthcare businesses.",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@rankandcare.com",
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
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
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.url,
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
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.email,
      contactType: "sales",
    },
  };
}
