import { siteConfig } from "@/lib/seo";

// Shared description of the site's MCP server, used by the /mcp endpoint
// and the server card at /.well-known/mcp/server-card.json.

export const MCP_PROTOCOL_VERSION = "2025-06-18";

export const mcpServerInfo = {
  name: "rankandcare",
  title: `${siteConfig.name} — healthcare growth services`,
  version: "1.0.0",
};

export const consultationInputSchema = {
  type: "object",
  properties: {
    name: { type: "string", description: "Full name of the person asking" },
    clinic_name: { type: "string", description: "Name of the clinic or practice" },
    email: { type: "string", format: "email", description: "Email address for the reply" },
    phone: { type: "string", description: "Phone number with country code" },
    service: {
      type: "string",
      description:
        "Service of interest, e.g. Healthcare SEO, Website Maintenance, Google Business Profile Optimization, AI Automations, Reputation Management",
    },
    message: { type: "string", description: "What the clinic needs help with" },
  },
  required: ["name", "clinic_name", "email", "phone", "message"],
  additionalProperties: false,
} as const;

export const consultationToolDescription =
  "Request a free clinic growth consultation from RankAndCare (healthcare SEO, website maintenance, Google Business Profile, AI automation). The team replies by email. Only use when the user asks to contact RankAndCare.";

export const mcpTools = [
  {
    name: "get_site_summary",
    title: "Get RankAndCare overview",
    description: "Returns RankAndCare's services, pricing in USD, case studies and FAQs as Markdown.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "book_free_consultation",
    title: "Book a free consultation",
    description: consultationToolDescription,
    inputSchema: consultationInputSchema,
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  },
];
