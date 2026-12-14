import { NextResponse } from "next/server";

import { clientIp, submitLead } from "@/lib/contact-mail";

// Contact form endpoint. Only built when the site runs as a server
// (Hostinger); the static GitHub Pages export leaves this file out (see
// pageExtensions in next.config.ts). Mail settings: see src/lib/contact-mail.ts.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const result = await submitLead(body, clientIp(request));
  return NextResponse.json({ message: result.message }, { status: result.status });
}
