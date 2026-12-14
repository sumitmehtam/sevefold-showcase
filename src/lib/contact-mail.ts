import nodemailer from "nodemailer";

// Sends consultation requests (website form and MCP tool) from the site's
// own Hostinger mailbox. Server-only: imported by *.server.ts routes, which
// the static GitHub Pages export leaves out.
//
// Environment variables (set on Hostinger):
//   SMTP_USER   mailbox to send from, e.g. hello@rankandcare.com (required)
//   SMTP_PASS   that mailbox's password (required)
//   SMTP_HOST   default smtp.hostinger.com
//   SMTP_PORT   default 465 (SSL)
//   CONTACT_TO  where leads are delivered, default SMTP_USER

const LIMITS = {
  name: 120,
  clinic_name: 160,
  email: 190,
  phone: 40,
  service: 120,
  message: 4000,
} as const;

type Field = keyof typeof LIMITS;

// Small in-memory throttle: 5 submissions per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function clean(value: unknown, max: number) {
  return String(value ?? "").trim().slice(0, max);
}

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ");
}

export type LeadResult = { status: number; message: string };

function json(message: string, status: number): LeadResult {
  return { status, message };
}

export async function submitLead(
  body: Record<string, unknown>,
  ip: string,
  source = "the website contact form",
): Promise<LeadResult> {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    console.error("[contact] SMTP_USER or SMTP_PASS is not set");
    return json("The contact form is not configured yet. Please email us directly.", 503);
  }

  if (rateLimited(ip)) {
    return json("Too many requests. Please try again in a few minutes.", 429);
  }

  // Honeypot: real visitors never fill this in. Pretend success for bots.
  if (clean(body.botcheck, 10)) {
    return json("Thanks. Your consultation request has been received.", 200);
  }

  const data = Object.fromEntries(
    (Object.keys(LIMITS) as Field[]).map((key) => [key, clean(body[key], LIMITS[key])]),
  ) as Record<Field, string>;
  for (const key of Object.keys(data) as Field[]) {
    if (key !== "message") data[key] = oneLine(data[key]);
  }

  const missing = (["name", "clinic_name", "email", "phone", "message"] as Field[]).filter((key) => !data[key]);
  if (missing.length > 0) {
    return json("Please fill in all the fields.", 422);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return json("Please enter a valid email address.", 422);
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const text = [
    `Name: ${data.name}`,
    `Clinic: ${data.clinic_name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Service: ${data.service || "Not sure yet"}`,
    "",
    "Message:",
    data.message,
    "",
    `Sent from ${source} (IP ${ip}).`,
  ].join("\n");

  try {
    await transporter.sendMail({
      from: { name: "RankAndCare website", address: user },
      to: process.env.CONTACT_TO || user,
      replyTo: { name: data.name, address: data.email },
      subject: `New consultation request: ${data.clinic_name}`,
      text,
    });
  } catch (error) {
    console.error("[contact] sending failed:", error instanceof Error ? error.message : error);
    return json("We couldn't send your request. Please try again or email us directly.", 502);
  }

  return json("Thanks. Your consultation request has been received. We will contact you shortly.", 200);
}

export function clientIp(request: Request) {
  return (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
}
