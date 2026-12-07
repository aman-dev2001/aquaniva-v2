import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validations";

/**
 * Newsletter sign-up. Forwards { email } to NEWSLETTER_WEBHOOK_URL (Mailchimp/Brevo/Zapier, etc.).
 * Returns 503 "not_configured" when unset so the UI never claims a subscription that didn't happen.
 */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    if (parsed.error.issues.some((i) => i.path[0] === "website")) return NextResponse.json({ ok: true }, { status: 202 });
    return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  }
  const endpoint = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!endpoint) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: parsed.data.email, subscribedAt: new Date().toISOString(), source: "website-footer" }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Upstream responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[newsletter] forwarding failed", err);
    return NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });
  }
}
