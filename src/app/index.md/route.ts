import { llmsMarkdown } from "@/lib/llms";

export const dynamic = "force-static";

// Markdown version of the homepage, served to agents that ask for
// Accept: text/markdown (see src/middleware.server.ts).
export function GET() {
  return new Response(llmsMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
