This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Contact form backend

The contact form submits to `POST /api/contact`. The handler validates the request, checks the private `Enquiries` worksheet's current tab and header row, appends a row with `INSERT_ROWS`, then requests a notification from Resend. It reads and maps existing headers before each write. It never creates tabs or changes headers. If the tab is missing or required columns are absent, it fails closed without appending.

The required worksheet columns are `id`, `created_at`, `name`, `email`, `message`, `status`, `email_status`, `company_name`, `country`, `role`, `phone`, `company_website`, `industry`, `organization_type`, `inquiry_type`, `project_timeline`, `preferred_contact`, `source`, and `submission_id`. Header matching is case-insensitive and accepts common spacing/label variants. Keep any existing columns; add missing enquiry columns at the right after reviewing the current header row. Existing rows and headers are not rewritten.

`email_status` starts as `pending` and is updated to `accepted` if Resend accepts the notification request, or `failed` if sending fails. `accepted` does not confirm delivery to the recipient's mailbox; delivery confirmation would require a separately configured Resend webhook. A saved enquiry is retained if email fails.

### Google Sheets setup

1. Use the existing spreadsheet ID in `.env.example`; do not create a replacement spreadsheet. In its Google Cloud project, enable the Google Sheets API and create a dedicated service account with a key. Store the service account email and private key only in server-side environment variables. The key can be stored with literal `\n` sequences; the server converts them to newlines.
2. Read the service account's `client_email` from its credentials. In the existing spreadsheet's **Share** dialog, add that exact email address with **Editor** access. Keep **General access** set to **Restricted**; do not enable public or link access. This one-sheet share is required because service accounts do not automatically have access to personal spreadsheets.
3. Confirm the worksheet tab is named `Enquiries`. If it does not exist, create that tab manually in the existing spreadsheet. Review row 1 before changing it. Preserve current headers and rows; add only missing required columns at the end. The API checks the tab and headers before appending and refuses to write if the structure is incomplete.
4. Set `GOOGLE_SHEETS_SPREADSHEET_ID`, `GOOGLE_SHEETS_SHEET_NAME`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, and `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY` in `.env.local` or the server's secret manager. The spreadsheet ID and tab name are already filled in `.env.example`; no credentials are included there. Do not add a `NEXT_PUBLIC_` prefix to credentials or commit `.env.local`.
5. In Resend, configure and verify a sending domain/address. Keep `CONTACT_FROM_EMAIL` set to that verified sender; set `CONTACT_TO_EMAIL` to the notification inbox. The visitor email remains `reply-to`. Configure `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` as private server-side variables.
6. Start locally with `npm run dev`. Local development uses a process-local limit of five submissions per IP per hour.

Production requires Upstash Redis REST credentials in `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. The endpoint uses a shared sliding-window limit of five requests per IP per hour and fails closed with `503` if the production limiter is not configured or unavailable. Ensure the hosting platform supplies a trustworthy `x-real-ip` or `x-forwarded-for` header; forwarded IP headers must be set by a trusted proxy. Configure these variables as server-only secrets. The in-memory local limiter is not suitable for production or multiple server instances.

### API behavior

- `200`: this idempotency key was already found in the worksheet; a second notification is not sent.
- `201`: the enquiry row was appended. Email notification may have been accepted or may have failed; the visitor is told only that the message was received.
- `400` / `413` / `415`: invalid, oversized, or unsupported request.
- `429`: rate limit reached; `Retry-After` indicates when to retry.
- `503`: spreadsheet, rate-limit, or service configuration is unavailable. No success is reported if the row append is not confirmed.

The hidden `website` form field is a honeypot and must remain empty. Automated tests mock Google Sheets, rate limiting, and Resend; they never write enquiries to the real spreadsheet or send email.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
