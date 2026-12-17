import { beforeEach, describe, expect, it, vi } from "vitest";
import { createGoogleSheetsStore, type GoogleSheetsApi } from "./google-sheets";

vi.mock("server-only", () => ({}));

const headers = [
  "created_at", "id", "name", "email", "message", "status", "email_status",
  "company_name", "country", "role", "phone", "company_website", "industry",
  "organization_type", "inquiry_type", "project_timeline", "preferred_contact",
  "source", "submission_id", "Existing Notes",
];

const submission = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "Let's discuss a project.",
  website: "",
  source: "conversation_page" as const,
  country: "India",
  inquiry_type: "AI/ML project" as const,
  submission_id: "request-123",
};

function mockSheets() {
  const calls: string[] = [];
  const api: GoogleSheetsApi = {
    spreadsheets: {
      get: vi.fn(async () => {
        calls.push("inspect-sheet");
        return { data: { sheets: [{ properties: { sheetId: 10, title: "Enquiries" } }] } };
      }),
      values: {
        get: vi.fn(async ({ range }) => {
          calls.push(`read:${range}`);
          if (range.endsWith("!1:1")) return { data: { values: [headers] } };
          return { data: { values: [["record-abc"]] } };
        }),
        batchGet: vi.fn(async () => {
          calls.push("read-existing-ids");
          return { data: { valueRanges: [{ values: [[]] }, { values: [[]] }] } };
        }),
        append: vi.fn(async () => {
          calls.push("append");
          return { data: { updates: { updatedRange: "'Enquiries'!A2:T2", updatedRows: 1 } } };
        }),
        update: vi.fn(async () => {
          calls.push("update-status");
          return { data: {} };
        }),
      },
    },
  };
  return { api, calls };
}

function createStore(api: GoogleSheetsApi) {
  return createGoogleSheetsStore(
    () => api,
    () => ({
      spreadsheetId: "mock-spreadsheet-id",
      sheetName: "Enquiries",
    }),
  );
}

describe("Google Sheets contact storage", () => {
  beforeEach(() => vi.clearAllMocks());

  it("inspects the existing tab and headers before appending without replacing existing data", async () => {
    const { api, calls } = mockSheets();
    const store = createStore(api);
    const result = await store.insert(submission);

    expect(result).toMatchObject({ duplicate: false, id: expect.any(String) });
    expect(calls).toEqual([
      "inspect-sheet",
      "read:'Enquiries'!1:1",
      "read-existing-ids",
      "append",
    ]);
    expect(api.spreadsheets.values.append).toHaveBeenCalledWith(expect.objectContaining({
      spreadsheetId: "mock-spreadsheet-id",
      range: "'Enquiries'",
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: { values: [expect.arrayContaining(["Ada Lovelace", "ada@example.com", "Let's discuss a project."])] },
    }));
    const row = vi.mocked(api.spreadsheets.values.append).mock.calls[0][0].requestBody.values[0];
    expect(row).toHaveLength(headers.length);
    expect(row.at(-1)).toBe("");
    expect(row[6]).toBe("pending");
    expect(row[17]).toBe("conversation_page");
  });

  it("does not write if the configured Enquiries tab does not exist", async () => {
    const { api } = mockSheets();
    vi.mocked(api.spreadsheets.get).mockResolvedValue({ data: { sheets: [{ properties: { title: "Other" } }] } });
    const store = createStore(api);

    await expect(store.insert(submission)).rejects.toThrow("does not exist");
    expect(api.spreadsheets.values.append).not.toHaveBeenCalled();
  });

  it("does not write if the existing headers do not contain the required fields", async () => {
    const { api } = mockSheets();
    vi.mocked(api.spreadsheets.values.get).mockResolvedValue({ data: { values: [["Name", "Email", "Message"]] } });
    const store = createStore(api);

    await expect(store.insert(submission)).rejects.toThrow("missing required columns");
    expect(api.spreadsheets.values.batchGet).not.toHaveBeenCalled();
    expect(api.spreadsheets.values.append).not.toHaveBeenCalled();
  });

  it("recognizes a repeated submission and avoids another row", async () => {
    const { api } = mockSheets();
    vi.mocked(api.spreadsheets.values.batchGet).mockResolvedValue({
      data: { valueRanges: [{ values: [["prior-id"]] }, { values: [["request-123"]] }] },
    });
    const store = createStore(api);

    await expect(store.insert(submission)).resolves.toEqual({ id: "prior-id", duplicate: true });
    expect(api.spreadsheets.values.append).not.toHaveBeenCalled();
  });

  it("updates only the matching row's email status", async () => {
    const { api } = mockSheets();
    const store = createStore(api);

    await store.updateEmailStatus("record-abc", "failed");

    expect(api.spreadsheets.values.update).toHaveBeenCalledWith({
      spreadsheetId: "mock-spreadsheet-id",
      range: "'Enquiries'!G2",
      valueInputOption: "RAW",
      requestBody: { values: [["failed"]] },
    });
  });
});
