import { beforeEach, describe, expect, it, vi } from "vitest";
import { createContactPostHandler, type ContactHandlerDependencies } from "./handler";

const oldContactPayload = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "I would like to discuss a project.",
  website: "",
};

const conversationPayload = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  country: "India",
  phone: "+91 98765 43210",
  company_name: "Analytical Engines",
  role: "Founder",
  company_website: "https://example.com",
  industry: "Technology",
  organization_type: "Startup",
  inquiry_type: "AI/ML project",
  message: "I would like to discuss a project.",
  project_timeline: "Within one month",
  preferred_contact: "Email",
  source: "conversation_page",
};

function createDependencies(overrides: Partial<ContactHandlerDependencies> = {}) {
  const dependencies: ContactHandlerDependencies = {
    rateLimit: vi.fn(async () => ({ allowed: true, retryAfterSeconds: 0 })),
    insert: vi.fn(async () => ({ id: "message-id", duplicate: false })),
    sendEmail: vi.fn(async () => undefined),
    updateEmailStatus: vi.fn(async () => undefined),
    ...overrides,
  };
  return { dependencies, post: createContactPostHandler(dependencies) };
}

function request(body: unknown, options: { raw?: string; headers?: Record<string, string> } = {}) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "x-real-ip": "203.0.113.8", ...options.headers },
    body: options.raw ?? JSON.stringify(body),
  });
}

async function responseBody(response: Response) {
  return response.json() as Promise<Record<string, unknown>>;
}

describe("POST /api/contact handler", () => {
  beforeEach(() => vi.clearAllMocks());

  it("continues to accept the original contact form payload", async () => {
    const { dependencies, post } = createDependencies();
    const response = await post(request(oldContactPayload));
    expect(response.status).toBe(201);
    expect((await responseBody(response)).success).toBe(true);
    expect(dependencies.insert).toHaveBeenCalledWith(expect.objectContaining({
      name: oldContactPayload.name,
      email: oldContactPayload.email,
      message: oldContactPayload.message,
      source: "contact_form",
      submission_id: expect.any(String),
    }));
  });

  it("accepts and stores a complete conversation-page payload", async () => {
    const { dependencies, post } = createDependencies();
    const response = await post(request(conversationPayload));
    expect(response.status).toBe(201);
    expect(dependencies.insert).toHaveBeenCalledWith(expect.objectContaining({
      country: "India",
      phone: "+91 98765 43210",
      company_name: "Analytical Engines",
      role: "Founder",
      company_website: "https://example.com",
      industry: "Technology",
      organization_type: "Startup",
      inquiry_type: "AI/ML project",
      project_timeline: "Within one month",
      preferred_contact: "Email",
      source: "conversation_page",
    }));
  });

  it("allows omitted optional conversation fields", async () => {
    const { dependencies, post } = createDependencies();
    const response = await post(request(conversationPayload));
    expect(response.status).toBe(201);
    expect(dependencies.insert).toHaveBeenCalledOnce();
  });

  it.each([
    ["name", { ...conversationPayload, name: " " }],
    ["email", { ...conversationPayload, email: "not-an-email" }],
    ["country", { ...conversationPayload, country: "" }],
    ["inquiry type", { ...conversationPayload, inquiry_type: "" }],
    ["message", { ...conversationPayload, message: " " }],
  ])("rejects missing or invalid required %s", async (_field, body) => {
    const { dependencies, post } = createDependencies();
    const response = await post(request(body));
    expect(response.status).toBe(400);
    expect(dependencies.insert).not.toHaveBeenCalled();
  });

  it("rejects invalid country names", async () => {
    const { dependencies, post } = createDependencies();
    const response = await post(request({ ...conversationPayload, country: "Middle Earth" }));
    expect(response.status).toBe(400);
    expect((await responseBody(response)).fields).toHaveProperty("country");
    expect(dependencies.insert).not.toHaveBeenCalled();
  });

  it("rejects unexpected option values", async () => {
    const { dependencies, post } = createDependencies();
    const response = await post(request({ ...conversationPayload, project_timeline: "Next year maybe" }));
    expect(response.status).toBe(400);
    expect((await responseBody(response)).fields).toHaveProperty("project_timeline");
    expect(dependencies.insert).not.toHaveBeenCalled();
  });

  it("rejects oversized messages", async () => {
    const { dependencies, post } = createDependencies();
    const response = await post(request({ ...conversationPayload, message: "x".repeat(5001) }));
    expect(response.status).toBe(400);
    expect((await responseBody(response)).fields).toHaveProperty("message");
    expect(dependencies.insert).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON", async () => {
    const { dependencies, post } = createDependencies();
    const response = await post(request({}, { raw: "{broken" }));
    expect(response.status).toBe(400);
    expect((await responseBody(response)).error).toBe("invalid_json");
    expect(dependencies.insert).not.toHaveBeenCalled();
  });

  it("rejects a filled honeypot", async () => {
    const { dependencies, post } = createDependencies();
    const response = await post(request({ ...oldContactPayload, website: "spam.example" }));
    expect(response.status).toBe(400);
    expect(dependencies.insert).not.toHaveBeenCalled();
  });

  it("rejects a rate-limited request before storing it", async () => {
    const { dependencies, post } = createDependencies({
      rateLimit: vi.fn(async () => ({ allowed: false, retryAfterSeconds: 60 })),
    });
    const response = await post(request(conversationPayload));
    expect(response.status).toBe(429);
    expect(response.headers.get("retry-after")).toBe("60");
    expect(dependencies.insert).not.toHaveBeenCalled();
  });

  it("does not report success when database insertion fails", async () => {
    const { dependencies, post } = createDependencies({
      insert: vi.fn(async () => { throw new Error("database details must not leak"); }),
    });
    const response = await post(request(conversationPayload));
    expect(response.status).toBe(503);
    expect(await responseBody(response)).toMatchObject({ success: false, error: "storage_failed" });
    expect(dependencies.sendEmail).not.toHaveBeenCalled();
  });

  it("preserves the database record and records email failure", async () => {
    const { dependencies, post } = createDependencies({
      sendEmail: vi.fn(async () => { throw new Error("provider details must not leak"); }),
    });
    const response = await post(request(conversationPayload));
    expect(response.status).toBe(201);
    expect((await responseBody(response)).success).toBe(true);
    expect(dependencies.updateEmailStatus).toHaveBeenCalledWith("message-id", "failed");
  });

  it("does not send duplicate notifications for an idempotent retry", async () => {
    const { dependencies, post } = createDependencies({
      insert: vi.fn(async () => ({ id: "message-id", duplicate: true })),
    });
    const response = await post(request({ ...conversationPayload, submission_id: "550e8400-e29b-41d4-a716-446655440000" }));
    expect(response.status).toBe(200);
    expect((await responseBody(response)).duplicate).toBe(true);
    expect(dependencies.sendEmail).not.toHaveBeenCalled();
  });

  it("only reports success after the database accepts the submission", async () => {
    const order: string[] = [];
    const { post } = createDependencies({
      insert: vi.fn(async () => { order.push("database"); return { id: "message-id", duplicate: false }; }),
      sendEmail: vi.fn(async () => { order.push("email"); }),
    });
    const response = await post(request(conversationPayload));
    expect(response.status).toBe(201);
    expect(order).toEqual(["database", "email"]);
  });
});
