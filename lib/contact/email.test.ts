import { afterEach, describe, expect, it, vi } from "vitest";

const { sendMock } = vi.hoisted(() => ({ sendMock: vi.fn() }));

vi.mock("server-only", () => ({}));
vi.mock("resend", () => ({
  Resend: class {
    emails = { send: sendMock };
  },
}));

import { sendContactNotification } from "./email";

describe("contact notification email", () => {
  const previousEnv = {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
  };

  afterEach(() => {
    vi.clearAllMocks();
    for (const [key, value] of Object.entries(previousEnv)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  it("uses configured recipient and verified sender and escapes enquiry HTML", async () => {
    process.env.RESEND_API_KEY = "test_resend_key";
    process.env.CONTACT_TO_EMAIL = "owner@example.test";
    process.env.CONTACT_FROM_EMAIL = "Jayadev Labs <verified@example.test>";
    sendMock.mockResolvedValue({ data: { id: "mock-email-id" }, error: null });

    await sendContactNotification({
      name: "<img src=x onerror=alert(1)>",
      email: "visitor@example.test",
      message: "Hello <script>alert(1)</script> & welcome",
      website: "",
      source: "conversation_page",
      country: "India",
      inquiry_type: "AI/ML project",
    });

    expect(sendMock).toHaveBeenCalledOnce();
    const payload = sendMock.mock.calls[0][0];
    expect(payload.to).toBe("owner@example.test");
    expect(payload.from).toBe("Jayadev Labs <verified@example.test>");
    expect(payload.replyTo).toBe("visitor@example.test");
    expect(payload.subject).not.toContain("<img");
    expect(payload.html).toContain("&lt;img src=x onerror=alert(1)&gt;");
    expect(payload.html).toContain("&lt;script&gt;alert(1)&lt;/script&gt; &amp; welcome");
    expect(payload.html).not.toContain("<script>alert(1)</script>");
  });
});
