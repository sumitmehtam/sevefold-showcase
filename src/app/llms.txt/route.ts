import { caseStudies, faqs, servicePageContent } from "@/lib/data";
import { markets, siteConfig } from "@/lib/seo";

export const dynamic = "force-static";

// A plain-text summary for AI assistants and LLM crawlers (llmstxt.org).
export function GET() {
  const url = siteConfig.url;
  const services = Object.entries(servicePageContent)
    .map(([slug, s]) => `- [${s.title}](${url}/${slug}): ${s.summary}`)
    .join("\n");
  const studies = caseStudies
    .map((c) => `- [${c.title}](${url}/case-studies/${c.slug})`)
    .join("\n");
  const questions = faqs.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n");

  const body = `# ${siteConfig.name}

> ${siteConfig.description}

${siteConfig.name} is a digital growth partner for doctors, clinics, hospitals and healthcare practices. It serves clients in ${markets.join(", ")}.

Contact: ${siteConfig.email} or ${url}/contact

## Services

${services}

## Case studies

${studies}

## Company

- [About](${url}/about)
- [Contact and free consultation](${url}/contact)

## Frequently asked questions

${questions}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
