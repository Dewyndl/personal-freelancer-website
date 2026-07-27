# Personal freelancer website

A fast, SEO-ready portfolio and service catalogue built with Next.js App Router, TypeScript, Tailwind CSS and PostgreSQL.

## Run locally

1. Copy `.env.example` to `.env.local` and fill in the values.
2. Create the database table with `psql "$DATABASE_URL" -f db/schema.sql`.
3. Install and run:

```bash
npm install
npm run dev
```

The public routes are `/`, `/services`, `/work`, and `/brief`. Service and case pages are statically generated; `/sitemap.xml` and `/robots.txt` are generated automatically.

The built-in consent prompt stores the visitor's analytics preference in a first-party cookie and local storage. Wire your analytics provider so it only initializes when that preference is `granted`.

## Lead delivery

`POST /api/leads` validates brief submissions, persists them to PostgreSQL, then posts the lead to `LEAD_WEBHOOK_URL` when configured. Configure that endpoint to forward the payload to email, Telegram, or your CRM.

The included rate limit is an intentionally small in-memory guard for a single instance. For a multi-instance Vercel deployment, replace it with a shared service such as Upstash Redis before launch.

Attachments are represented by a URL to keep user files out of the web process. In production, issue a direct-to-object-storage upload URL and send the resulting URL in `attachmentUrl`.

## Fixed-price offers

Offer pages live at `/offers/landing-page-sprint` and `/offers/product-audit`. Their checkout buttons use `/api/checkout/[slug]`, which reads the matching `PAYMENT_URL_*` variable server-side before redirecting to the payment provider. Configure provider webhooks to update your fulfilment process; no payment details touch this application.

Set the provider's success and cancellation return URLs to `/payment/success` and `/payment/cancelled` respectively. The success page is an acknowledgement only; fulfilment should still begin from a verified provider webhook.

## Private lead review

`/admin` lists the latest 100 leads and is protected by HTTP Basic authentication. Set a strong `ADMIN_PASSWORD` in the deployment platform; without it, the route returns 404. The status control updates each lead in PostgreSQL.

## Deploy

Deploy the repository to Vercel and configure `DATABASE_URL`, `LEAD_WEBHOOK_URL`, and `NEXT_PUBLIC_SITE_URL` in the Vercel project settings. Never commit production environment values.
