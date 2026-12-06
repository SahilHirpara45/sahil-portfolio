import { Resend } from "resend";
import { site } from "@/lib/site.config";
import { rateLimit } from "@/lib/rate-limit";
import { contactSchema, fieldErrors, reasonLabels, stripHtml } from "@/lib/validations";

const MIN_FILL_MS = 3000;

function json(body: Record<string, unknown>, status = 200, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    if (errors.website) return json({ ok: true });
    return json({ ok: false, error: "Please fix the highlighted fields.", fields: errors }, 422);
  }

  const data = parsed.data;
  if (Date.now() - data.startedAt < MIN_FILL_MS) {
    return json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const limited = rateLimit(ip);
  if (!limited.ok) {
    return json(
      { ok: false, error: "Too many messages from this connection. Please email me directly." },
      429,
      { "Retry-After": String(limited.retryAfterSeconds) },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return json(
      { ok: false, error: "The form is not connected yet. Please email me directly.", fallback: "mailto" },
      503,
    );
  }

  const name = stripHtml(data.name);
  const organization = stripHtml(data.organization);
  const message = stripHtml(data.message);
  const reason = reasonLabels[data.reason];

  const text = [
    `Name: ${name}`,
    `Email: ${data.email}`,
    organization ? `Company: ${organization}` : null,
    `About: ${reason}`,
    "",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const html = `<p><strong>Name:</strong> ${escapeHtml(name)}<br/><strong>Email:</strong> ${escapeHtml(
    data.email,
  )}<br/>${organization ? `<strong>Company:</strong> ${escapeHtml(organization)}<br/>` : ""}<strong>About:</strong> ${escapeHtml(
    reason,
  )}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL || site.email,
      replyTo: data.email,
      subject: `Portfolio message from ${name}${organization ? ` (${organization})` : ""}`,
      text,
      html,
    });
    if (error) throw new Error(error.message);
  } catch {
    return json(
      { ok: false, error: "The message could not be sent. Please email me directly.", fallback: "mailto" },
      502,
    );
  }

  return json({ ok: true });
}
