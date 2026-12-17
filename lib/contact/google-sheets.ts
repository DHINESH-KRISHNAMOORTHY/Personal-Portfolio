import "server-only";

import { randomUUID } from "node:crypto";
import { google } from "googleapis";
import type { ContactSubmission } from "./schema";

export interface GoogleSheetsApi {
  spreadsheets: {
    get: (params: { spreadsheetId: string; fields: string }) => Promise<{
      data: { sheets?: Array<{ properties?: { sheetId?: number | null; title?: string | null } | null }> | null };
    }>;
    values: {
      get: (params: { spreadsheetId: string; range: string; majorDimension?: string }) => Promise<{
        data: { values?: unknown[][] | null };
      }>;
      batchGet: (params: { spreadsheetId: string; ranges: string[]; majorDimension?: string }) => Promise<{
        data: { valueRanges?: Array<{ values?: unknown[][] | null } | null> | null };
      }>;
      append: (params: {
        spreadsheetId: string;
        range: string;
        valueInputOption: string;
        insertDataOption: string;
        requestBody: { values: string[][] };
      }) => Promise<{ data: { updates?: { updatedRange?: string | null; updatedRows?: number | null } | null } }>;
      update: (params: {
        spreadsheetId: string;
        range: string;
        valueInputOption: string;
        requestBody: { values: string[][] };
      }) => Promise<unknown>;
    };
  };
}

type SheetConfig = { spreadsheetId: string; sheetName: string };

const columns = [
  "id",
  "created_at",
  "name",
  "email",
  "message",
  "status",
  "email_status",
  "company_name",
  "country",
  "role",
  "phone",
  "company_website",
  "industry",
  "organization_type",
  "inquiry_type",
  "project_timeline",
  "preferred_contact",
  "source",
  "submission_id",
] as const;

type ContactColumn = (typeof columns)[number];

const requiredColumns = new Set<ContactColumn>(columns);

const headerAliases: Record<ContactColumn, string[]> = {
  id: ["id", "message_id"],
  created_at: ["created_at", "created", "timestamp", "submitted_at", "date"],
  name: ["name", "full_name"],
  email: ["email", "email_address"],
  message: ["message", "enquiry", "inquiry", "conversation"],
  status: ["status"],
  email_status: ["email_status", "notification_status"],
  company_name: ["company_name", "company", "organization"],
  country: ["country"],
  role: ["role", "designation", "job_title"],
  phone: ["phone", "mobile", "mobile_number"],
  company_website: ["company_website", "website", "company_url"],
  industry: ["industry"],
  organization_type: ["organization_type", "company_type"],
  inquiry_type: ["inquiry_type", "enquiry_type", "enquiry_category"],
  project_timeline: ["project_timeline", "timeline"],
  preferred_contact: ["preferred_contact", "contact_method"],
  source: ["source", "form_source"],
  submission_id: ["submission_id", "idempotency_key"],
};

function getConfig(): SheetConfig {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim();
  const sheetName = process.env.GOOGLE_SHEETS_SHEET_NAME?.trim();
  if (!spreadsheetId || !sheetName) {
    throw new Error("Google Sheets destination is not configured");
  }
  return { spreadsheetId, sheetName };
}

function getGoogleSheetsClient(): GoogleSheetsApi {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const key = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !key) throw new Error("Google service account credentials are not configured");

  const auth = new google.auth.JWT({
    email,
    key,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  return google.sheets({ version: "v4", auth }) as unknown as GoogleSheetsApi;
}

function quoteSheetName(name: string): string {
  return `'${name.replace(/'/g, "''")}'`;
}

function columnLetter(index: number): string {
  let value = index + 1;
  let result = "";
  while (value > 0) {
    const remainder = (value - 1) % 26;
    result = String.fromCharCode(65 + remainder) + result;
    value = Math.floor((value - 1) / 26);
  }
  return result;
}

function normalizeHeader(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function mapHeaders(values: unknown[][] | null | undefined): Map<ContactColumn, number> {
  const headers = values?.[0];
  if (!headers?.length) throw new Error("The Enquiries worksheet has no header row");

  const normalized = new Map<string, number>();
  headers.forEach((header, index) => {
    const key = normalizeHeader(header);
    if (!key) return;
    if (normalized.has(key)) throw new Error(`The Enquiries worksheet has a duplicate column header: ${key}`);
    normalized.set(key, index);
  });

  const mapping = new Map<ContactColumn, number>();
  for (const column of columns) {
    const index = headerAliases[column]
      .map(normalizeHeader)
      .map((alias) => normalized.get(alias))
      .find((value) => value !== undefined);
    if (index !== undefined) mapping.set(column, index);
  }

  const missing = [...requiredColumns].filter((column) => !mapping.has(column));
  if (missing.length) {
    throw new Error(`The Enquiries worksheet is missing required columns: ${missing.join(", ")}`);
  }
  return mapping;
}

async function inspectWorksheet(
  client: GoogleSheetsApi,
  { spreadsheetId, sheetName }: SheetConfig,
): Promise<{ range: string; headers: unknown[]; mapping: Map<ContactColumn, number> }> {
  const spreadsheet = await client.spreadsheets.get({
    spreadsheetId,
    fields: "sheets.properties(sheetId,title)",
  });
  const worksheetExists = spreadsheet.data.sheets?.some(
    (sheet) => sheet.properties?.title === sheetName,
  );
  if (!worksheetExists) {
    throw new Error(`Worksheet ${sheetName} does not exist; create it manually before accepting enquiries`);
  }

  const range = quoteSheetName(sheetName);
  const headerResponse = await client.spreadsheets.values.get({
    spreadsheetId,
    range: `${range}!1:1`,
    majorDimension: "ROWS",
  });
  const headers = headerResponse.data.values?.[0] ?? [];
  const mapping = mapHeaders([headers]);
  return { range, headers, mapping };
}

function getCell(values: unknown[][] | null | undefined, row: number): string {
  return String(values?.[0]?.[row] ?? "");
}

export function createGoogleSheetsStore(
  getClient: () => GoogleSheetsApi,
  getSheetConfig: () => SheetConfig,
) {
  async function insert(submission: ContactSubmission): Promise<{ id: string; duplicate: boolean }> {
    const client = getClient();
    const config = getSheetConfig();
    const { range, headers, mapping } = await inspectWorksheet(client, config);
    const submissionId = submission.submission_id ?? randomUUID();
    const idColumn = columnLetter(mapping.get("id")!);
    const submissionIdColumn = columnLetter(mapping.get("submission_id")!);

    // Read existing identifiers only after confirming this tab's header layout.
    // A repeat submission is acknowledged without appending another row/email.
    const existing = await client.spreadsheets.values.batchGet({
      spreadsheetId: config.spreadsheetId,
      ranges: [`${range}!${idColumn}2:${idColumn}`, `${range}!${submissionIdColumn}2:${submissionIdColumn}`],
      majorDimension: "COLUMNS",
    });
    const idValues = existing.data.valueRanges?.[0]?.values;
    const submissionValues = existing.data.valueRanges?.[1]?.values;
    const duplicateIndex = submissionValues?.[0]?.findIndex((value) => String(value) === submissionId) ?? -1;
    if (duplicateIndex >= 0) {
      const existingId = getCell(idValues, duplicateIndex);
      if (!existingId) throw new Error("An existing enquiry could not be confirmed");
      return { id: existingId, duplicate: true };
    }

    const id = randomUUID();
    const cells: Record<ContactColumn, string> = {
      id,
      created_at: new Date().toISOString(),
      name: submission.name,
      email: submission.email,
      message: submission.message,
      status: "new",
      email_status: "pending",
      company_name: submission.company_name ?? "",
      country: submission.country ?? "",
      role: submission.role ?? "",
      phone: submission.phone ?? "",
      company_website: submission.company_website ?? "",
      industry: submission.industry ?? "",
      organization_type: submission.organization_type ?? "",
      inquiry_type: submission.inquiry_type ?? "",
      project_timeline: submission.project_timeline ?? "",
      preferred_contact: submission.preferred_contact ?? "",
      source: submission.source ?? "contact_form",
      submission_id: submissionId,
    };
    const row = headers.map((_, index) => {
      const column = columns.find((candidate) => mapping.get(candidate) === index);
      return column ? cells[column] : "";
    });

    const appendResponse = await client.spreadsheets.values.append({
      spreadsheetId: config.spreadsheetId,
      range,
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: { values: [row] },
    });
    if (!appendResponse.data.updates?.updatedRange || appendResponse.data.updates.updatedRows !== 1) {
      throw new Error("Google Sheets did not confirm the enquiry append");
    }
    return { id, duplicate: false };
  }

  async function updateEmailStatus(id: string, emailStatus: "accepted" | "failed"): Promise<void> {
    const client = getClient();
    const config = getSheetConfig();
    const { range, mapping } = await inspectWorksheet(client, config);
    const idColumn = columnLetter(mapping.get("id")!);
    const statusColumn = columnLetter(mapping.get("email_status")!);
    const ids = await client.spreadsheets.values.get({
      spreadsheetId: config.spreadsheetId,
      range: `${range}!${idColumn}2:${idColumn}`,
      majorDimension: "COLUMNS",
    });
    const rowIndex = ids.data.values?.[0]?.findIndex((value) => String(value) === id) ?? -1;
    if (rowIndex < 0) throw new Error("The enquiry row could not be found");

    await client.spreadsheets.values.update({
      spreadsheetId: config.spreadsheetId,
      range: `${range}!${statusColumn}${rowIndex + 2}`,
      valueInputOption: "RAW",
      requestBody: { values: [[emailStatus]] },
    });
  }

  return { insert, updateEmailStatus };
}

const productionStore = createGoogleSheetsStore(getGoogleSheetsClient, getConfig);

export const insertContactMessage = productionStore.insert;
export const updateEmailStatus = productionStore.updateEmailStatus;

