import { NextResponse, type NextRequest } from "next/server";

// AI agents can ask for the homepage as Markdown (Accept: text/markdown).
// Browsers never send that, so people always get the normal HTML page.
// Server-only: the static GitHub Pages export leaves this file out
// (see pageExtensions in next.config.ts).
export function middleware(request: NextRequest) {
  const accept = request.headers.get("accept") ?? "";
  if (!/\btext\/markdown\b/i.test(accept)) return NextResponse.next();

  const response = NextResponse.rewrite(new URL("/index.md", request.url));
  // Keep the Markdown copy out of shared caches so the CDN never serves it to a browser.
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Vary", "Accept");
  return response;
}

export const config = {
  matcher: "/",
};
