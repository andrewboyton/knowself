# Deploying knowself.co.uk and app.knowself.co.uk

## Current state (13 December 2026)

- **DNS** for knowself.co.uk is managed at Hostinger.
- The live site was an old Lovable project (repo `andrewboyton/self`) served from **Netlify**: `@` A record `75.2.60.5` and `www` CNAME `knowself.netlify.app`.
- The Hostinger website for knowself.co.uk (account `u773490563`) exists but its document root is empty.

## One-time setup

1. **Supabase**: create the `knowself` project (London, `eu-west-2`), run the migration and seed, then in Auth settings set the Site URL to `https://app.knowself.co.uk` and add it to the redirect URLs. Turn on email confirmations.
2. **Supabase settings for the build** live in `apps/*/.env.production` (project `pkyiqglglcdelpoiulfl`, London). Only the publishable key goes there; never the service role key.
3. **Hostinger**:
   - Add the subdomain `app.knowself.co.uk` (or a separate website for it).
   - Connect GitHub in hPanel once, then set auto-deploy (static) of `andrewboyton/knowself`:
     - branch `deploy-web` → knowself.co.uk document root
     - branch `deploy-app` → app.knowself.co.uk document root
4. **DNS switch** (this takes the old Netlify site offline):
   - Replace the `@` A record `75.2.60.5` with the Hostinger website IP.
   - Replace the `www` CNAME `knowself.netlify.app` with `knowself.co.uk` (or Hostinger's value).
   - Add `app` pointing at Hostinger (A record or CNAME as hPanel shows).
   - Keep the Google site-verification TXT record.
   - Hostinger issues SSL certificates automatically once DNS resolves.
5. Optional clean-up afterwards: remove the custom domain from the Netlify site and archive `andrewboyton/self`.

## Every release

Merge to `main`. The workflow builds both apps and force-pushes the output to `deploy-web` and `deploy-app`; Hostinger pulls them automatically. `.htaccess` in each build handles HTTPS, single-page routing and security headers.

## Website content awaiting review

`apps/web/src/content.ts` holds all knowself.co.uk copy, taken word for word from DRAFT_Self_pitch_v23 (edits are marked `EDIT`).
On 14 December 2026 Drew approved publishing all previously held items (2016–2019 statistics, the "vitamin for depression" claim,
testimonials, team bios, phone numbers, the data/anonymity promises, EnSure/EnVest copy). Any new item given a `pending` reason is
hidden on the live site. To preview them with a "Pending review" label,
build with `VITE_SHOW_PENDING=true`. When an item is cleared, delete its `pending` field.
