import { mcpServerInfo, mcpTools, MCP_PROTOCOL_VERSION } from "@/lib/mcp";
import { siteConfig } from "@/lib/seo";

// MCP Server Card (SEP-1649): lets agents discover the /mcp endpoint.
// Server-only, like the endpoint it describes.

export const dynamic = "force-static";

export function GET() {
  const card = {
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.0",
    protocolVersion: MCP_PROTOCOL_VERSION,
    serverInfo: mcpServerInfo,
    description:
      "Learn about RankAndCare's healthcare SEO, website maintenance, Google Business Profile and AI automation services, and request a free consultation.",
    documentationUrl: `${siteConfig.url}/llms.txt`,
    transport: { type: "streamable-http", endpoint: `${siteConfig.url}/mcp` },
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false },
    tools: mcpTools.map(({ name, title, description }) => ({ name, title, description })),
  };

  return Response.json(card, {
    headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" },
  });
}
