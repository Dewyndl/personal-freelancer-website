# Personal freelancer website

[![CI](https://github.com/Dewyndl/personal-freelancer-website/actions/workflows/ci.yml/badge.svg)](https://github.com/Dewyndl/personal-freelancer-website/actions/workflows/ci.yml)

A dark, fast, SEO-ready portfolio and service catalogue for an independent product engineer. It gives prospects a clear route from a service or case study to a qualified brief or a fixed-price provider checkout.

Built with Next.js App Router, TypeScript, Tailwind CSS, PostgreSQL, and Zod.

## What is included

- Public home page, service catalogue, service detail pages, selected-work index, and case-study pages.
- Search essentials: page metadata, canonical URLs, Open Graph image, JSON-LD on service and case-study pages, `robots.txt`, and a generated sitemap.
- A server-validated project brief form with a honeypot field and a small per-IP in-memory rate limit.
- PostgreSQL lead storage, optional webhook notification, and a private lead-review UI.
- Fixed-price offer pages that hand off to a provider-hosted checkout; payment details never pass through this application.
- An analytics-consent prompt that records a visitor preference before analytics is initialized.

## Requirements

- Node.js 20.9 or newer.
- A PostgreSQL database for lead capture and lead review.
- A deployment environment such as Vercel.

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file:

   ```bash
   cp .env.example .env.local
   ```

3. Set `DATABASE_URL` in `.env.local`, then create the database table:

   ```bash
   psql "$DATABASE_URL" -f db/schema.sql
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes in deployed environments | Canonical site origin, sitemap URLs, and structured-data URLs. Use the full HTTPS URL with no trailing slash. |
| `DATABASE_URL` | Yes for briefs and lead review | PostgreSQL connection string. |
| `LEAD_WEBHOOK_URL` | Optional | Receives a JSON notification after a lead is stored. Use it to forward leads to email, Telegram, or a CRM. |
| `PAYMENT_URL_LANDING_PAGE_SPRINT` | Required to sell that offer | Hosted checkout URL for the landing-page sprint. |
| `PAYMENT_URL_PRODUCT_AUDIT` | Required to sell that offer | Hosted checkout URL for the product audit. |
| `ADMIN_PASSWORD` | Reserved | Intended credential for private admin access; authentication enforcement is still a launch task. |

Never commit `.env.local`, real checkout links, database URLs, webhook URLs, or passwords.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Positioning, featured services, selected work, and contact CTA. |
| `/services` | Service catalogue. |
| `/services/[slug]` | SEO service detail page with FAQ and service schema. |
| `/work` | Selected-work index. |
| `/work/[slug]` | Case study with problem, approach, outcome, stack, and case-study schema. |
| `/brief` | Qualified enquiry form. Pass a preselected service with `?service=service-slug`. |
| `/offers/[slug]` | Fixed-price offer and provider-checkout handoff. |
| `/payment/success` | Checkout return acknowledgement; not payment verification. |
| `/payment/cancelled` | Checkout cancellation return page. |
| `/admin` | Lead-review interface. Do not expose publicly until route-level authentication is implemented. |
| `/sitemap.xml` and `/robots.txt` | Generated search-engine discovery files. |

## Lead flow

`POST /api/leads` accepts the brief form payload. The route validates all fields server-side, rejects honeypot submissions, and permits four requests per IP per minute in a single process.

Each valid lead is saved to PostgreSQL first. When `LEAD_WEBHOOK_URL` is configured, the saved lead is then posted to that URL. A webhook failure is logged but does not discard the stored lead or make the visitor submit again; the lead remains visible in the database/admin interface.

The current rate limit is intentionally in-memory. Replace it with a shared limit (for example Upstash Redis) before running multiple serverless instances. Attachments are URLs only. For production uploads, use direct-to-object-storage uploads and submit the resulting URL as `attachmentUrl`.

## Fixed-price checkout

The checkout endpoint at `/api/checkout/[slug]` selects the offer's matching `PAYMENT_URL_*` variable on the server and redirects the visitor to the payment provider. If it is not configured, the visitor is returned to the relevant brief form.

Configure the provider's return URLs as:

- Success: `https://your-domain.example/payment/success`
- Cancellation: `https://your-domain.example/payment/cancelled`

Treat provider webhooks—not the success page—as the source of truth for paid status and fulfilment.

## Content updates

Edit [`src/lib/content.ts`](src/lib/content.ts) to change the site identity, services, case studies, and fixed-price offers. Keep slugs stable once URLs are indexed. When adding a service or case study, its static page and sitemap entry are generated automatically.

Add genuine screenshots and verified public project/repository links before presenting a case study as client proof. Do not substitute placeholder claims for real evidence.

## Verify before deployment

```bash
npm run lint
npm run build
```

Before launch, also:

- Run the database schema against the production database.
- Submit a real test brief and verify it is stored and reaches the intended webhook destination.
- Configure and test provider payment webhooks.
- Implement and test authentication for both `/admin` and `/admin/api/leads/[id]` before entering production credentials.
- Connect analytics only after the consent preference is `granted`.
- Measure mobile Lighthouse performance and accessibility, then retain the results with the release.

## Deployment

Deploy the repository to Vercel (or another Node-compatible host), set the environment variables above in the deployment platform, and use the production domain for `NEXT_PUBLIC_SITE_URL`. Keep all secrets in the platform's encrypted environment store.
