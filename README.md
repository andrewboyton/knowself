# Knowself

Code for **knowself.co.uk** (the public website) and **app.knowself.co.uk** (the Self web app).

| Path | What it is |
| --- | --- |
| `apps/web` | knowself.co.uk: the marketing homepage, with "register interest" sign-ups |
| `apps/app` | app.knowself.co.uk: the Self app (welcome, sign-up, verification, onboarding, Privacy Guard PIN, home, Manage apps) |
| `packages/ui` | Shared design tokens (Tailwind preset), the Self wordmark, app icons and the Supabase client |
| `supabase/` | Database migrations, seed data and local config |
| `docs/` | Deployment and launch notes |

Stack: React 18, TypeScript, Vite, Tailwind CSS, Supabase (auth + Postgres with Row Level Security), GitHub Actions, Hostinger.

The design spec these screens follow is in the Claude project doc `claude/app-design-spec-and-user-journeys.md`.

## Run locally

```bash
npm install
cp .env.example apps/web/.env   # then fill in the Supabase URL and anon key
cp .env.example apps/app/.env
npm run dev:web    # http://localhost:5173
npm run dev:app    # http://localhost:5174
```

Without Supabase settings the website still works (sign-ups show an error) and the app shows an "almost ready" screen.

## Database

```bash
supabase link --project-ref <project-ref>
supabase db push            # applies supabase/migrations
psql "$DATABASE_URL" -f supabase/seed.sql
```

Every table has Row Level Security. Users only see their own rows; consents are append-only; organisations are looked up by code through a security-definer function.

## Deploy

Pushing to `main` runs `.github/workflows/ci.yml`: type-check, build, then publish the built files to the `deploy-web` and `deploy-app` branches. Hostinger deploys those branches automatically. See `docs/deploy.md`.

## Before launch (not code)

- Clinical/safeguarding review of the "Need help now?" content (currently a marked placeholder), the age gate, and all anonymity and privacy wording.
- Terms and Privacy Policy documents (the sign-up asks users to agree to them).
- Email: knowself.co.uk has no MX records, so hello@ and media@ don't receive mail yet.
- Logo SVG and an Objective webfont licence (Outfit is the fallback).
