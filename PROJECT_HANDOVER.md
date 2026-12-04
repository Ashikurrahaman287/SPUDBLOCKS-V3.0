# PROJECT HANDOVER

## A. Project Overview

- Project: Spudblocks Corporate Website
- Domain: `https://spudblocks.com`
- Frontend: Next.js App Router, React, TypeScript, Tailwind CSS
- Animation: Motion for React and CSS
- Backend direction: Supabase
- Database: Supabase PostgreSQL
- Hosting direction: Vercel

## B. Website Features

Completed implementation:

- Homepage
- About
- Capabilities overview
- AI & Automation
- Software Engineering
- Cybersecurity
- Industries
- Work placeholder
- Insights placeholder
- Careers no-open-positions state
- Contact form
- Contact server endpoint
- Admin login
- Admin dashboard
- Inquiry management
- Article management
- Dynamic article and case-study routes
- Sitemap and robots

No fictional projects, clients, testimonials, awards, statistics, employees, offices, or vacancies were added.

## C. Infrastructure

- Repository: configured GitHub remote.
- Vercel: not configured locally.
- Supabase: client and migration code exist; no project credentials or migration execution.
- Database: migration file provided.
- Storage: deferred.
- Domain: documented only; DNS unchanged.

## D. Environment Variables

See `.env.example`.

Public:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Server-only:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

Optional notification values are documented in `.env.example`.

## E. Local Development

```powershell
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
npm start
```

Use `http://localhost:3000` for local development.

## F. Deployment

Vercel deployment has not been performed.

Before production:

1. Approve a Supabase project.
2. Configure environment variables.
3. Apply the migration.
4. Provision an administrator.
5. Configure notification provider if required.
6. Create a Vercel preview deployment.
7. Verify routes and workflows.
8. Configure `spudblocks.com` only after explicit approval.

Rollback should use the latest known-good Vercel deployment or Git commit.

## G. Administration

- Login: `/admin/login`
- Dashboard: `/admin`
- Inquiries: `/admin/inquiries`
- Articles: `/admin/articles`
- New article: `/admin/articles/new`

Provisioning requires an authenticated Supabase user and matching `admin_profiles` record.

## H. Security

- Supabase service-role key is server-only.
- Protected tables use RLS.
- Public submission is validated and rate-limited.
- Public write operations require server configuration.
- Administrator access uses Supabase Auth and profile authorization.

Remaining live security verification requires Supabase credentials and a deployed environment.

## I. Verification Results

- TypeScript: passed.
- ESLint: passed.
- Production build: passed.
- npm dependency audit: passed with no reported vulnerabilities.
- Local HTTP smoke test: passed for `/`, `/about`, `/capabilities`, `/contact`, `/admin/login`, `/sitemap.xml`, and `/robots.txt`.
- Local contact API: returned the expected 503 configuration error because Supabase credentials are unavailable.
- Live Supabase migration: not run.
- Live authentication: not verified.
- Live form persistence: not verified.
- Production deployment: not performed.
- Responsive browser testing: not yet measured in an automated browser session.

## J. Outstanding Work

- Approve and provide official logo and brand assets.
- Approve and provide missing contact and legal information.
- Select and configure Supabase project.
- Execute and verify database migration.
- Provision and test an administrator.
- Approve and configure notification provider.
- Configure Vercel preview and production environments.
- Verify domain and DNS separately.
- Add approved portfolio projects and articles.
- Replace placeholder industries and no-open-positions states only with approved content.
- Perform automated browser, accessibility, and responsive testing.
