import { z } from "zod";
import { isCountryName } from "./countries";

export const organizationTypes = [
  "Startup",
  "Small business",
  "Medium-sized business",
  "Enterprise",
  "Educational institution",
  "Individual/freelancer",
  "Other",
] as const;

export const inquiryTypes = [
  "AI/ML project",
  "AI automation",
  "Freelance collaboration",
  "Business partnership",
  "Internship/job opportunity",
  "Technical consultation",
  "General enquiry",
  "Other",
] as const;

export const projectTimelines = [
  "Immediately",
  "Within one month",
  "Within three months",
  "Exploring possibilities",
  "Not decided",
] as const;

export const preferredContacts = ["Email", "Phone", "Either"] as const;
export const contactSources = ["contact_form", "conversation_page"] as const;

const emptyToUndefined = (value: unknown) =>
  typeof value === "string" && value.trim() === "" ? undefined : value;

const optionalText = (maximum: number) =>
  z.preprocess(emptyToUndefined, z.string().trim().max(maximum).optional());

const optionalChoice = <T extends readonly [string, ...string[]]>(values: T) =>
  z.preprocess(emptyToUndefined, z.enum(values).optional());

const optionalCountry = z.preprocess(
  emptyToUndefined,
  z.string().trim().max(100).refine(isCountryName, "Choose a valid country.").optional(),
);

const companyNameSchema = optionalText(150);
const roleSchema = optionalText(120);
const industrySchema = optionalText(120);
const organizationTypeSchema = optionalChoice(organizationTypes);
const inquiryTypeOptionalSchema = optionalChoice(inquiryTypes);
const timelineSchema = optionalChoice(projectTimelines);
const preferredContactSchema = optionalChoice(preferredContacts);

const phoneSchema = optionalText(30).refine(
  (value) => value === undefined || /^[+()\d.\-\s]{5,30}$/.test(value),
  "Enter a valid phone number.",
);

const companyWebsiteSchema = z.preprocess(
  emptyToUndefined,
  z.string().trim().max(2_048).url("Enter a valid URL, including https://.").optional(),
);

const nameSchema = z.string().trim().min(1, "Enter your full name.").max(100, "Name is too long.");
const emailSchema = z.string().trim().email("Enter a valid email address.").max(254, "Email is too long.");
const messageSchema = z.string().trim().min(1, "Add a message so I know how I can help.").max(5_000, "Message must be 5,000 characters or fewer.");
const countrySchema = z.string().trim().max(100).refine(isCountryName, "Choose a valid country.");

export const conversationAboutYouSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  country: countrySchema,
  phone: phoneSchema,
  company_name: companyNameSchema,
  role: roleSchema,
});

export const conversationOrganizationSchema = z.object({
  company_website: companyWebsiteSchema,
  industry: industrySchema,
  organization_type: organizationTypeSchema,
});

export const conversationMessageSchema = z.object({
  inquiry_type: z.enum(inquiryTypes, { error: "Choose an enquiry type." }),
  message: messageSchema,
  project_timeline: timelineSchema,
  preferred_contact: preferredContactSchema,
});

export const contactSubmissionSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  message: messageSchema,

  // Existing contact form honeypot. Keep `website` for compatibility.
  website: z.string().max(0).optional(),

  company_name: companyNameSchema,
  country: optionalCountry,
  role: roleSchema,
  phone: phoneSchema,
  company_website: companyWebsiteSchema,
  industry: industrySchema,
  organization_type: organizationTypeSchema,
  inquiry_type: inquiryTypeOptionalSchema,
  project_timeline: timelineSchema,
  preferred_contact: preferredContactSchema,
  source: z.enum(contactSources).optional(),
  submission_id: z.uuid().optional(),
}).superRefine((submission, context) => {
  if (submission.source === "conversation_page") {
    if (!submission.country) {
      context.addIssue({ code: "custom", path: ["country"], message: "Choose your country." });
    }
    if (!submission.inquiry_type) {
      context.addIssue({ code: "custom", path: ["inquiry_type"], message: "Choose an enquiry type." });
    }
  }
});

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;

export const CONTACT_REQUEST_MAX_BYTES = 24_000;
