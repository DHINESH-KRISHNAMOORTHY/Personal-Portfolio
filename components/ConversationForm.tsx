"use client";

import { useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import {
  conversationAboutYouSchema,
  conversationMessageSchema,
  conversationOrganizationSchema,
  contactSubmissionSchema,
  inquiryTypes,
  organizationTypes,
  preferredContacts,
  projectTimelines,
} from "@/lib/contact/schema";
import { countryOptions } from "@/lib/contact/countries";
import { ArrowRightIcon, MailIcon, SendIcon } from "./icons";

type FormValues = {
  name: string;
  email: string;
  country: string;
  phone: string;
  company_name: string;
  role: string;
  company_website: string;
  industry: string;
  organization_type: string;
  inquiry_type: string;
  message: string;
  project_timeline: string;
  preferred_contact: string;
};

type FieldKey = keyof FormValues;
type FormStatus = "idle" | "submitting" | "success" | "error";

const initialValues: FormValues = {
  name: "",
  email: "",
  country: "",
  phone: "",
  company_name: "",
  role: "",
  company_website: "",
  industry: "",
  organization_type: "",
  inquiry_type: "",
  message: "",
  project_timeline: "",
  preferred_contact: "",
};

const steps = ["About you", "Your organization", "The conversation"] as const;

function issuesByField(error: { issues: Array<{ path: PropertyKey[]; message: string }> }) {
  return error.issues.reduce<Record<string, string>>((result, issue) => {
    const key = String(issue.path[0] ?? "form");
    result[key] ??= issue.message;
    return result;
  }, {});
}

function Field({
  id,
  label,
  required = false,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="conversation-label" htmlFor={id}>
        {label}{required && <span className="ml-1 text-amber" aria-hidden="true">*</span>}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      {children}
      {error && <p className="conversation-error" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  );
}

function TextInput({
  name,
  label,
  value,
  onChange,
  errors,
  required,
  ...props
}: {
  name: FieldKey;
  label: string;
  value: string;
  onChange: (name: FieldKey, value: string) => void;
  errors: Record<string, string>;
  required?: boolean;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "value" | "onChange" | "required">) {
  const id = `conversation-${name}`;
  const error = errors[name];
  return (
    <Field id={id} label={label} required={required} error={error}>
      <input
        {...props}
        id={id}
        name={name}
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="conversation-field"
      />
    </Field>
  );
}

function SelectInput({
  name,
  label,
  value,
  onChange,
  errors,
  required,
  options,
  placeholder = "Select an option",
}: {
  name: FieldKey;
  label: string;
  value: string;
  onChange: (name: FieldKey, value: string) => void;
  errors: Record<string, string>;
  required?: boolean;
  options: readonly string[] | Array<{ name: string; code: string }>;
  placeholder?: string;
}) {
  const id = `conversation-${name}`;
  const error = errors[name];
  return (
    <Field id={id} label={label} required={required} error={error}>
      <select
        id={id}
        name={name}
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="conversation-field"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => {
          const optionName = typeof option === "string" ? option : option.name;
          const optionValue = typeof option === "string" ? option : option.name;
          return <option key={typeof option === "string" ? option : option.code} value={optionValue}>{optionName}</option>;
        })}
      </select>
    </Field>
  );
}

function MessageInput({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (name: FieldKey, value: string) => void;
  error?: string;
}) {
  const id = "conversation-message";
  return (
    <Field id={id} label="Conversation / message" required error={error}>
      <textarea
        id={id}
        name="message"
        value={value}
        onChange={(event) => onChange("message", event.target.value)}
        required
        rows={6}
        maxLength={5000}
        placeholder="Share a little context about what you’re looking to build or discuss."
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : "conversation-message-hint"}
        className="conversation-field min-h-36 resize-y leading-relaxed"
      />
      <p id="conversation-message-hint" className="mt-2 text-xs text-fog">Up to 5,000 characters.</p>
    </Field>
  );
}

export default function ConversationForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const busy = useRef(false);
  const submissionId = useRef<string | null>(null);

  const updateField = (name: FieldKey, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    if (status !== "submitting") {
      setStatus("idle");
      submissionId.current = null;
    }
  };

  const validateStep = () => {
    const schema = [
      conversationAboutYouSchema,
      conversationOrganizationSchema,
      conversationMessageSchema,
    ][step];
    const result = schema.safeParse(values);
    if (!result.success) {
      setErrors(issuesByField(result.error));
      return false;
    }
    setErrors((current) => {
      const next = { ...current };
      for (const key of Object.keys(result.data)) delete next[key];
      return next;
    });
    return true;
  };

  const continueStep = () => {
    if (!validateStep()) return;
    setStep((current) => Math.min(current + 1, steps.length - 1));
    setServerMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setStep((current) => Math.max(current - 1, 0));
    setServerMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < steps.length - 1) {
      continueStep();
      return;
    }
    if (busy.current || status === "submitting" || !validateStep()) return;

    const idempotencyKey = submissionId.current ?? crypto.randomUUID();
    submissionId.current = idempotencyKey;
    const parsed = contactSubmissionSchema.safeParse({
      ...values,
      source: "conversation_page",
      website: "",
      submission_id: idempotencyKey,
    });
    if (!parsed.success) {
      setErrors(issuesByField(parsed.error));
      return;
    }

    busy.current = true;
    setStatus("submitting");
    setServerMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json().catch(() => null) as {
        success?: boolean;
        message?: string;
        fields?: Record<string, string>;
      } | null;

      if (response.ok && result?.success) {
        setStatus("success");
        setServerMessage("");
      } else {
        if (result?.fields) setErrors((current) => ({ ...current, ...result.fields }));
        setStatus("error");
        setServerMessage(result?.message ?? "We couldn’t submit your enquiry. Please try again.");
      }
    } catch {
      setStatus("error");
      setServerMessage("We couldn’t reach the server. Your details are still here; please try again.");
    } finally {
      busy.current = false;
    }
  };

  if (status === "success") {
    return (
      <section className="conversation-card mx-auto max-w-3xl rounded-3xl p-7 text-center sm:p-12" aria-live="polite">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-amber/30 bg-amber/10 text-amber">
          <MailIcon className="h-6 w-6" />
        </span>
        <p className="eyebrow mt-7 justify-center">Enquiry received</p>
        <h1 className="mega mt-4 text-2xl leading-tight text-snow sm:text-3xl">Thank you for reaching out.</h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-mist">
          Your enquiry has been saved. I’ll review the details and follow up as soon as I can.
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          Return to the portfolio <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-mist transition-colors hover:text-amber">
          <span aria-hidden="true">←</span> Back to portfolio
        </Link>
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fog">A direct line to Jayadev Labs</span>
      </div>

      <div className="mb-9 max-w-3xl">
        <p className="eyebrow">A focused business enquiry</p>
        <h1 className="mega mt-5 text-[1.55rem] leading-[1.22] text-snow sm:text-[2rem] lg:text-[2.35rem]">
          Tell me what you’re building.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist sm:text-[17px]">
          A few details help me understand the opportunity and respond with useful next steps. This is a direct enquiry form, not an automated chat.
        </p>
      </div>

      <section className="conversation-card rounded-3xl p-5 sm:p-8 lg:p-10" aria-label="Conversation enquiry form">
        <div className="mb-8">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-mist">
              Step {String(step + 1).padStart(2, "0")} <span className="text-fog">/ 03 · {steps[step]}</span>
            </p>
            <span className="font-mono text-[11px] text-fog">{Math.round(((step + 1) / steps.length) * 100)}%</span>
          </div>
          <div className="conversation-progress" aria-label={`Step ${step + 1} of ${steps.length}`}>
            <span style={{ width: `${((step + 1) / steps.length) * 100}%` }} />
          </div>
          <ol className="mt-5 grid grid-cols-3 gap-2" aria-label="Form steps">
            {steps.map((label, index) => (
              <li key={label} className={`border-t pt-2 font-mono text-[10px] uppercase tracking-[0.1em] sm:text-[11px] ${index === step ? "border-amber text-amber" : index < step ? "border-amber/55 text-mist" : "border-line-2 text-fog"}`}>
                <span className="mr-1.5">0{index + 1}</span>{label}
              </li>
            ))}
          </ol>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {step === 0 && (
            <div className="section-enter">
              <div className="mb-6">
                <h2 className="font-display text-lg font-bold uppercase tracking-[0.06em] text-snow">About you</h2>
                <p className="mt-2 text-sm leading-relaxed text-fog">A few contact details to help me address you properly.</p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <TextInput name="name" label="Full name" value={values.name} onChange={updateField} errors={errors} required autoComplete="name" maxLength={100} placeholder="Your full name" />
                <TextInput name="email" label="Professional email" value={values.email} onChange={updateField} errors={errors} required type="email" autoComplete="email" maxLength={254} placeholder="you@company.com" />
                <SelectInput name="country" label="Country" value={values.country} onChange={updateField} errors={errors} required options={countryOptions} placeholder="Select your country" />
                <TextInput name="phone" label="Mobile number (optional)" value={values.phone} onChange={updateField} errors={errors} type="tel" autoComplete="tel" maxLength={30} placeholder="+1 555 010 1234" />
                <TextInput name="company_name" label="Company name (optional)" value={values.company_name} onChange={updateField} errors={errors} maxLength={150} autoComplete="organization" placeholder="Your organization" />
                <TextInput name="role" label="Role / designation (optional)" value={values.role} onChange={updateField} errors={errors} maxLength={120} autoComplete="organization-title" placeholder="Your role" />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="section-enter">
              <div className="mb-6">
                <h2 className="font-display text-lg font-bold uppercase tracking-[0.06em] text-snow">About your organization</h2>
                <p className="mt-2 text-sm leading-relaxed text-fog">Optional context helps me understand your team and environment.</p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <TextInput name="company_website" label="Company website (optional)" value={values.company_website} onChange={updateField} errors={errors} type="url" maxLength={2048} placeholder="https://example.com" />
                <TextInput name="industry" label="Industry (optional)" value={values.industry} onChange={updateField} errors={errors} maxLength={120} placeholder="e.g. Healthcare, SaaS" />
                <SelectInput name="organization_type" label="Organization type (optional)" value={values.organization_type} onChange={updateField} errors={errors} options={organizationTypes} />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="section-enter">
              <div className="mb-6">
                <h2 className="font-display text-lg font-bold uppercase tracking-[0.06em] text-snow">The conversation</h2>
                <p className="mt-2 text-sm leading-relaxed text-fog">Tell me what you have in mind. I’ll respond personally.</p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <SelectInput name="inquiry_type" label="What would you like to discuss?" value={values.inquiry_type} onChange={updateField} errors={errors} required options={inquiryTypes} />
                <SelectInput name="project_timeline" label="Project timeline (optional)" value={values.project_timeline} onChange={updateField} errors={errors} options={projectTimelines} />
                <SelectInput name="preferred_contact" label="Preferred contact method (optional)" value={values.preferred_contact} onChange={updateField} errors={errors} options={preferredContacts} />
                <div className="sm:col-span-2">
                  <MessageInput value={values.message} onChange={updateField} error={errors.message} />
                </div>
              </div>
            </div>
          )}

          {serverMessage && <p className="mt-6 rounded-xl border border-red-300/20 bg-red-400/5 px-4 py-3 text-sm leading-relaxed text-red-200" role="alert">{serverMessage}</p>}

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" onClick={goBack} disabled={step === 0 || status === "submitting"} className="btn btn-ghost disabled:cursor-not-allowed disabled:opacity-40">
              Back
            </button>
            {step < 2 ? (
              <button type="button" onClick={continueStep} className="btn btn-primary">
                Continue <ArrowRightIcon className="h-4 w-4" />
              </button>
            ) : (
              <button type="submit" disabled={status === "submitting"} className="btn btn-primary disabled:cursor-wait disabled:opacity-65">
                <SendIcon className="h-4 w-4" /> {status === "submitting" ? "Submitting…" : "Send enquiry"}
              </button>
            )}
          </div>
        </form>
      </section>

      <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-fog">
        Your details are used only to respond to this enquiry. Required fields are marked with an asterisk.
      </p>
    </div>
  );
}
