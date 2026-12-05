import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";

/**
 * Contact form endpoint.
 * - Validates input with the same Zod schema as the client.
 * - Silently accepts honeypot-filled submissions (bots) without forwarding them.
 * - Forwards valid enquiries as JSON to CONTACT_WEBHOOK_URL (CRM, email service, Zapier, etc.).
 * - Returns 503 "not_configured" when no endpoint is set, so the UI never shows a false success.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    // A filled honeypot means a bot: respond neutrally without processing.
    if (parsed.error.issues.some((i) => i.path[0] === "company")) {
      return NextResponse.json({ ok: true }, { status: 202 });
    }
    return NextResponse.json({ ok: false, error: "validation", issues: parsed.error.issues.map((i) => i.path.join(".")) }, { status: 422 });
  }

  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const { company: _honeypot, ...enquiry } = parsed.data;
  void _honeypot;
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...enquiry, receivedAt: new Date().toISOString(), source: "website-contact-form" }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Upstream responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] forwarding failed", err);
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }
}
