"use client";

import { useEffect } from "react";

import { assetPath } from "@/lib/assets";
import { consultationInputSchema, consultationToolDescription } from "@/lib/mcp";

// WebMCP: expose the site's actions to AI agents running in the browser.
// Does nothing in browsers without navigator.modelContext.

type ToolResult = { content: { type: "text"; text: string }[]; isError?: boolean };
type WebMcpTool = {
  name: string;
  description: string;
  inputSchema: object;
  annotations?: Record<string, boolean>;
  execute: (input: Record<string, unknown>) => Promise<ToolResult>;
};
type ModelContext = {
  registerTool?: (tool: WebMcpTool) => unknown;
  unregisterTool?: (name: string) => void;
};

const text = (value: string, isError = false): ToolResult => ({ content: [{ type: "text", text: value }], isError });

export function WebMcpTools() {
  useEffect(() => {
    const modelContext = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!modelContext?.registerTool) return;

    const tools: WebMcpTool[] = [
      {
        name: "get_site_summary",
        description: "Returns RankAndCare's services, pricing in USD, case studies and FAQs as Markdown.",
        inputSchema: { type: "object", properties: {} },
        annotations: { readOnlyHint: true },
        async execute() {
          const response = await fetch(assetPath("/llms.txt"));
          return response.ok ? text(await response.text()) : text("Could not load the site summary.", true);
        },
      },
    ];

    const contactApi = process.env.NEXT_PUBLIC_CONTACT_API;
    if (contactApi) {
      tools.push({
        name: "book_free_consultation",
        description: consultationToolDescription,
        inputSchema: consultationInputSchema,
        annotations: { readOnlyHint: false },
        async execute(input) {
          const response = await fetch(contactApi, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...input, service: input.service || "Not sure yet" }),
          });
          const result = (await response.json().catch(() => ({}))) as { message?: string };
          return text(result.message || (response.ok ? "Request sent." : "Request failed."), !response.ok);
        },
      });
    }

    const registered: string[] = [];
    for (const tool of tools) {
      try {
        modelContext.registerTool(tool);
        registered.push(tool.name);
      } catch {
        // Already registered (e.g. by the form annotations) or unsupported shape.
      }
    }

    return () => {
      for (const name of registered) {
        try {
          modelContext.unregisterTool?.(name);
        } catch {
          // ignore
        }
      }
    };
  }, []);

  return null;
}
