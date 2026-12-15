// Vercel function: emails a contact form enquiry to the site owner through Resend.
// Needs RESEND_API_KEY in the Vercel project settings. Without it the page offers a filled-in email instead.
import { buildEmail, normalizeEnquiry, validateEnquiry } from "../src/enquiry.js";
import { EMAIL } from "../src/site.js";

const reply = (status, body) => Response.json(body, { status });

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function renderHtml({ subject, rows, calendarUrl }, { name, email, message }) {
  const cells = rows
    .map(([label, value]) => `<tr>
      <td style="padding:8px 16px 8px 0;color:#6b7280;font-size:14px;vertical-align:top;white-space:nowrap">${label}</td>
      <td style="padding:8px 0;color:#111827;font-size:14px">${escape(value)}</td>
    </tr>`)
    .join("");
  const button = (url, label, style) =>
    `<a href="${escape(url)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 20px;border-radius:999px;font-size:14px;font-weight:600;text-decoration:none;${style}">${label}</a>`;
  const replyUrl = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`;

  return `<!DOCTYPE html>
<html><body style="margin:0;padding:24px;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif">
  <div style="max-width:560px;margin:0 auto;padding:28px;background:#ffffff;border-radius:12px">
    <h1 style="margin:0 0 16px;font-size:20px;line-height:1.3;color:#111827">${escape(subject)}</h1>
    <table style="width:100%;border-collapse:collapse">${cells}</table>
    ${message ? `<div style="margin:16px 0 24px;padding:16px;background:#f9fafb;border-radius:8px;color:#111827;font-size:15px;line-height:1.6;white-space:pre-wrap">${escape(message)}</div>` : '<div style="height:20px"></div>'}
    ${calendarUrl ? button(calendarUrl, "Add to Google Calendar", "background:#111827;color:#ffffff") : ""}
    ${button(replyUrl, `Reply to ${escape(name)}`, calendarUrl ? "border:1px solid #d1d5db;color:#111827" : "background:#111827;color:#ffffff")}
  </div>
</body></html>`;
}

export async function POST(request) {
  let input;
  try {
    input = await request.json();
  } catch {
    return reply(400, { error: "Invalid request." });
  }

  // People never see this field; bots fill it in. Pretend it worked.
  if (input?.website) return reply(200, { ok: true });

  const enquiry = normalizeEnquiry(input);
  const errors = validateEnquiry(enquiry);
  if (Object.keys(errors).length > 0) return reply(400, { errors });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return reply(503, { error: "Email sending is not set up." });

  const message = buildEmail(enquiry);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // Resend's shared sender works without a verified domain, but only to the account owner's address.
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || EMAIL],
        reply_to: enquiry.email,
        subject: message.subject,
        text: message.text,
        html: renderHtml(message, enquiry),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("Resend refused the email:", response.status, await response.text());
      return reply(502, { error: "The email could not be sent." });
    }
  } catch (error) {
    console.error("Resend could not be reached:", error);
    return reply(502, { error: "The email could not be sent." });
  }
  return reply(200, { ok: true });
}
