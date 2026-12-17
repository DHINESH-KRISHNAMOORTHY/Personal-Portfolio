import {
  CONTACT_REQUEST_MAX_BYTES,
  contactSubmissionSchema,
  type ContactSubmission,
} from "./schema";

export interface ContactHandlerDependencies {
  rateLimit: (ip: string) => Promise<{ allowed: boolean; retryAfterSeconds: number }>;
  insert: (submission: ContactSubmission) => Promise<{ id: string; duplicate: boolean }>;
  sendEmail: (submission: ContactSubmission) => Promise<void>;
  updateEmailStatus: (id: string, status: "accepted" | "failed") => Promise<void>;
}

function json(body: Record<string, unknown>, status: number, headers?: HeadersInit): Response {
  return Response.json(body, { status, headers });
}

function getClientIp(request: Request): string {
  // Prefer the platform-set single-IP header. Otherwise use the rightmost
  // forwarded entry, which is normally the address appended by the proxy.
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 128);
  const forwarded = request.headers.get("x-forwarded-for");
  const candidate = forwarded?.split(",").map((part) => part.trim()).filter(Boolean).at(-1);
  return candidate?.slice(0, 128) ?? "unknown";
}

export function createContactPostHandler(dependencies: ContactHandlerDependencies) {
  return async function POST(request: Request): Promise<Response> {
    try {
      if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
        return json({ success: false, error: "unsupported_media_type", message: "Send the form as JSON." }, 415);
      }

      const declaredLength = Number(request.headers.get("content-length") ?? 0);
      if (declaredLength > CONTACT_REQUEST_MAX_BYTES) {
        return json({ success: false, error: "payload_too_large", message: "The message is too large." }, 413);
      }

      let rateLimit: Awaited<ReturnType<ContactHandlerDependencies["rateLimit"]>>;
      try {
        rateLimit = await dependencies.rateLimit(getClientIp(request));
      } catch {
        return json({ success: false, error: "service_unavailable", message: "Contact is temporarily unavailable. Please try again later." }, 503);
      }
      if (!rateLimit.allowed) {
        return json(
          { success: false, error: "rate_limited", message: "Too many messages. Please try again later." },
          429,
          { "Retry-After": String(rateLimit.retryAfterSeconds) },
        );
      }

      let rawBody: string;
      try {
        rawBody = await request.text();
        if (new TextEncoder().encode(rawBody).byteLength > CONTACT_REQUEST_MAX_BYTES) {
          return json({ success: false, error: "payload_too_large", message: "The message is too large." }, 413);
        }
      } catch {
        return json({ success: false, error: "invalid_json", message: "The request body could not be read." }, 400);
      }

      let body: unknown;
      try {
        body = JSON.parse(rawBody);
      } catch {
        return json({ success: false, error: "invalid_json", message: "The request body must be valid JSON." }, 400);
      }

      const parsed = contactSubmissionSchema.safeParse(body);
      if (!parsed.success) {
        const fields = parsed.error.issues.reduce<Record<string, string>>((result, issue) => {
          const field = String(issue.path[0] ?? "form");
          result[field] ??= issue.message;
          return result;
        }, {});
        return json(
          { success: false, error: "validation_error", message: "Check the highlighted fields and try again.", fields },
          400,
        );
      }

      const submission: ContactSubmission = {
        name: parsed.data.name,
        email: parsed.data.email,
        message: parsed.data.message,
        company_name: parsed.data.company_name,
        country: parsed.data.country,
        role: parsed.data.role,
        phone: parsed.data.phone,
        company_website: parsed.data.company_website,
        industry: parsed.data.industry,
        organization_type: parsed.data.organization_type,
        inquiry_type: parsed.data.inquiry_type,
        project_timeline: parsed.data.project_timeline,
        preferred_contact: parsed.data.preferred_contact,
        source: parsed.data.source ?? "contact_form",
        submission_id: parsed.data.submission_id ?? crypto.randomUUID(),
      };
      try {
        const saved = await dependencies.insert(submission);
        if (saved.duplicate) {
          return json({ success: true, duplicate: true, message: "Your message has already been received." }, 200);
        }

        let emailStatus: "accepted" | "failed" = "accepted";
        try {
          await dependencies.sendEmail(submission);
        } catch {
          emailStatus = "failed";
        }

        try {
          await dependencies.updateEmailStatus(saved.id, emailStatus);
        } catch {
          // The message is safely stored. Keep the response truthful and avoid
          // exposing provider or database details to the visitor.
          console.error("[contact] Email status update failed");
        }

        return json({ success: true, message: "Your message has been received." }, 201);
      } catch {
        return json({ success: false, error: "storage_failed", message: "We could not save your message. Please try again." }, 503);
      }
    } catch {
      return json({ success: false, error: "internal_error", message: "Something went wrong. Please try again later." }, 500);
    }
  };
}
