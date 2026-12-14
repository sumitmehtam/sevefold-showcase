import { NextResponse } from "next/server";

import { clientIp, submitLead } from "@/lib/contact-mail";
import { llmsMarkdown } from "@/lib/llms";
import { mcpServerInfo, mcpTools, MCP_PROTOCOL_VERSION } from "@/lib/mcp";

// A small, stateless MCP server (Streamable HTTP transport, JSON responses)
// so AI agents can read about RankAndCare and request a consultation.
// Server-only: the static GitHub Pages export leaves this file out.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type RpcRequest = { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> };

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version",
};

function reply(payload: unknown, status = 200) {
  return NextResponse.json(payload, { status, headers: CORS });
}

const ok = (id: RpcRequest["id"], result: unknown) => ({ jsonrpc: "2.0", id: id ?? null, result });
const fail = (id: RpcRequest["id"], code: number, message: string) => ({
  jsonrpc: "2.0",
  id: id ?? null,
  error: { code, message },
});
const text = (value: string, isError = false) => ({ content: [{ type: "text", text: value }], isError });

async function handle(message: RpcRequest, ip: string) {
  const { id, method, params = {} } = message;

  switch (method) {
    case "initialize":
      return ok(id, {
        protocolVersion: MCP_PROTOCOL_VERSION,
        capabilities: { tools: { listChanged: false } },
        serverInfo: mcpServerInfo,
        instructions:
          "Use get_site_summary to learn about RankAndCare's services, pricing and FAQs. Use book_free_consultation only when the user asks to contact RankAndCare.",
      });
    case "ping":
      return ok(id, {});
    case "tools/list":
      return ok(id, { tools: mcpTools });
    case "tools/call": {
      const name = String(params.name ?? "");
      const args = (params.arguments ?? {}) as Record<string, unknown>;
      if (name === "get_site_summary") return ok(id, text(llmsMarkdown()));
      if (name === "book_free_consultation") {
        const result = await submitLead(args, ip, "the MCP book_free_consultation tool");
        return ok(id, text(result.message, result.status >= 400));
      }
      return fail(id, -32602, `Unknown tool: ${name}`);
    }
    default:
      return fail(id, -32601, `Method not found: ${method}`);
  }
}

export async function POST(request: Request) {
  let body: RpcRequest | RpcRequest[];
  try {
    body = (await request.json()) as RpcRequest | RpcRequest[];
  } catch {
    return reply(fail(null, -32700, "Parse error"), 400);
  }

  const ip = clientIp(request);
  const messages = Array.isArray(body) ? body : [body];
  // Notifications (no id) get no response body.
  const requests = messages.filter((m) => m && m.id !== undefined && m.id !== null);
  const responses = await Promise.all(requests.map((m) => handle(m, ip)));

  if (responses.length === 0) return new Response(null, { status: 202, headers: CORS });
  return reply(Array.isArray(body) ? responses : responses[0]);
}

export function GET() {
  // No server-to-client stream: this server only answers requests.
  return new Response("Method Not Allowed", { status: 405, headers: { ...CORS, Allow: "POST, OPTIONS" } });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
