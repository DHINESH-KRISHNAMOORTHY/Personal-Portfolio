import { sendContactNotification } from "@/lib/contact/email";
import { insertContactMessage, updateEmailStatus } from "@/lib/contact/google-sheets";
import { createContactPostHandler } from "@/lib/contact/handler";
import { checkContactRateLimit } from "@/lib/contact/rate-limit";

export const POST = createContactPostHandler({
  rateLimit: checkContactRateLimit,
  insert: insertContactMessage,
  sendEmail: sendContactNotification,
  updateEmailStatus,
});

function methodNotAllowed(): Response {
  return Response.json(
    { success: false, error: "method_not_allowed", message: "Use POST to submit this form." },
    { status: 405, headers: { Allow: "POST" } },
  );
}

export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;
export const OPTIONS = methodNotAllowed;
