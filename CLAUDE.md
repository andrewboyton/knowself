# Working on this repo

- Two products: `apps/web` (knowself.co.uk, public) and `apps/app` (app.knowself.co.uk, signed-in). Always say which one a change affects.
- Naming: the app is **Self**; the company is **Know Self** (never "Know Self Limited"). Use the lockup **"Self by Know Self"** everywhere the brand is named. "knowself" appears only in the domain and email addresses (knowself.co.uk).
- The app screens are a fixed design spec (Claude project doc `claude/app-design-spec-and-user-journeys.md` and the layout PDFs). Match them; ask before redesigning.
- Use the tokens in `packages/ui/tailwind-preset.cjs` (brand red `#ee3550`, A = 6% of width via `--a`). `#939597` and `#bbbdc0` are never body-text colours. Small red text uses `brand-ink` (`#c81a36`).
- British English. Warm, plain, non-clinical tone. No alarmist language.
- Never write crisis/safeguarding copy, diagnostic wording, or anonymity/confidentiality promises without flagging them for clinical/legal review. The "Need help now?" sheet holds a marked placeholder on purpose.
- Supabase: every table has RLS. Add a migration in `supabase/migrations` for any schema change; never use the service role key in front-end code.
- Accessibility: WCAG 2.1 AA, visible focus, 44px targets, labels on every input, `prefers-reduced-motion` respected.
- Check both apps with `npm run typecheck && npm run build` before pushing.
