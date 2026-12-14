import { llmsMarkdown } from "@/lib/llms";

export const dynamic = "force-static";

// A plain-text summary for AI assistants and LLM crawlers (llmstxt.org).
export function GET() {
  return new Response(llmsMarkdown(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
