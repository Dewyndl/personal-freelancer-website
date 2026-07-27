# Personal Freelancer Services Website

## Goal

Build the primary public website for the freelancer: a dark, fast, SEO-oriented catalogue of services and proof of work that converts a visitor into a qualified enquiry or a fixed-price order.

## Users and core journeys

- Prospect discovers a service page through search, reads a relevant case, and submits a short brief.
- Prospect compares fixed-price services, selects one, and starts an order/payment flow.
- Freelancer manages services, cases, incoming enquiries, and enquiry status.

## MVP scope

- Home page with positioning, featured services, proof, FAQ, and contact CTA.
- Service catalogue, category pages, and an SEO page per service.
- Portfolio/case pages with problem, approach, stack, result, screenshots, and links.
- Brief form: contact details, selected service, budget, timing, attachments, consent.
- Fixed-price offer pages and a payment-provider handoff; payment confirmation may initially be manual/webhook-backed.
- Minimal private admin for content and lead review, or a content layer backed by a database.

## Information model

- `service`: slug, title, summary, full description, category, starting_price, delivery_days, technologies, FAQ, status.
- `case_study`: slug, title, services, problem, solution, outcome, screenshots, live_url, repository_url.
- `lead`: id, name, contacts, service_slug, message, budget, deadline, source, status, created_at.
- `fixed_offer`: service reference, price, inclusions, options, payment URL/status.

## Technical design

Use Next.js App Router, TypeScript, Tailwind CSS, PostgreSQL and a small ORM. Render public marketing pages statically or with revalidation; use server actions/API routes for forms. Validate all input server-side, rate-limit form submission, store uploads outside the web process, and send leads to email/Telegram/webhook. Deploy to Vercel with environment variables held only in the deployment platform.

## Quality and acceptance criteria

- Lighthouse mobile performance and accessibility are measured and documented before launch.
- Every public service page has title, description, canonical URL, Open Graph image, schema markup where appropriate, and sitemap inclusion.
- A submitted brief is validated, persisted, acknowledged to the user, and reaches the freelancer reliably.
- No credentials, customer contacts, or admin routes are exposed in the public repository.

## Delivery phases

1. Content inventory, sitemap, design system, and static page shell.
2. Services, cases, SEO metadata, responsive UI, and analytics consent.
3. Lead form, persistence, notifications, and spam protection.
4. Fixed-price flow, deployment, screenshots, and a portfolio case study.

## Non-goals for MVP

Do not build a marketplace, multi-vendor accounts, a complex CMS, or custom payment processing. Use a provider checkout and expand only after real lead flow exists.
