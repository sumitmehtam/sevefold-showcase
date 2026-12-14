import type { MetadataRoute } from "next";

import { caseStudies, servicePageContent } from "@/lib/data";
import { siteConfig } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // Built as a static file, so this is the date of the last deploy.
  const lastModified = new Date();
  const page = (path: string, priority: number) => ({
    url: `${siteConfig.url}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
  });

  return [
    page("/", 1),
    ...Object.keys(servicePageContent).map((slug) => page(`/${slug}`, 0.9)),
    page("/case-studies", 0.8),
    ...caseStudies.map((study) => page(`/case-studies/${study.slug}`, 0.6)),
    page("/about", 0.7),
    page("/contact", 0.8),
  ];
}
