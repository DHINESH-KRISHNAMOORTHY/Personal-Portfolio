import "server-only";

import { Resend } from "resend";
import type { ContactSubmission } from "./schema";

let resend: Resend | undefined;

function getResend(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("Resend API key is not configured");
  resend ??= new Resend(apiKey);
  return resend;
}

export async function sendContactNotification(submission: ContactSubmission): Promise<void> {
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!to || !from) throw new Error("Contact email addresses are not configured");

  const details: Array<[string, string | undefined]> = [
    ["Name", submission.name],
    ["Email", submission.email],
    ["Country", submission.country],
    ["Phone", submission.phone],
    ["Company", submission.company_name],
    ["Role", submission.role],
    ["Website", submission.company_website],
    ["Industry", submission.industry],
    ["Organization type", submission.organization_type],
    ["Enquiry type", submission.inquiry_type],
    ["Project timeline", submission.project_timeline],
    ["Preferred contact", submission.preferred_contact],
    ["Source", submission.source],
  ];
  const providedDetails = details.filter(
    (detail): detail is [string, string] => Boolean(detail[1]),
  );

  const escapeHtml = (value: string) => value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

  const text = [
    ...providedDetails.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    submission.message,
  ].join("\n");

  const rows = providedDetails.map(([label, value]) =>
    `<tr><th align="left" style="padding:8px 14px 8px 0;color:#b5b5c1;font:600 12px Arial,sans-serif;vertical-align:top">${escapeHtml(label)}</th><td style="padding:8px 0;color:#ededf3;font:14px Arial,sans-serif">${escapeHtml(value)}</td></tr>`,
  ).join("");

  const { error } = await getResend().emails.send({
    from,
    to,
    replyTo: submission.email,
    subject: "New Jayadev Labs portfolio enquiry",
    text,
    html: `<div style="margin:0 auto;max-width:640px;padding:28px;background:#0a0a11;color:#ededf3;font-family:Arial,sans-serif"><p style="margin:0 0 8px;color:#fb923c;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase">Jayadev Labs · New enquiry</p><h1 style="margin:0 0 24px;font-size:22px">${escapeHtml(submission.name)}</h1><table style="width:100%;border-collapse:collapse">${rows}</table><h2 style="margin:26px 0 10px;color:#fb923c;font-size:13px;letter-spacing:1px;text-transform:uppercase">Message</h2><div style="border:1px solid #292936;border-radius:12px;padding:16px;color:#ededf3;font-size:14px;line-height:1.7;white-space:pre-wrap">${escapeHtml(submission.message)}</div></div>`,
  });

  if (error) throw new Error("Contact notification was not accepted by the email provider");
}
