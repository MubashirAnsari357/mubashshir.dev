# mubashshir.dev — Portfolio

A CMS-driven developer portfolio built like a product: Next.js 16 (App Router, Cache Components), React 19, TypeScript strict, Tailwind CSS v4, shadcn/ui (Base UI), Motion, and Sanity — behind a CMS-agnostic clean architecture. Runs entirely on free tiers.

## Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16 (Cache Components, typed routes, Turbopack) |
| Styling | Tailwind v4 (CSS-first tokens), shadcn/ui `base-nova` on Base UI |
| Animation | Motion (`LazyMotion` + `m.*`, reduced-motion aware) |
| CMS | Sanity Studio v6, embedded at `/studio` (swappable — see below) |
| Forms | React Hook Form + Zod v4, server action + Resend |
| Code highlighting | Shiki (server-side, dual theme) |
| Counters/rate limits | Upstash Redis |
| Analytics | Vercel Analytics + Speed Insights |
| Hosting | Vercel (Hobby) |

## Architecture

The UI never knows which CMS is in use:

```
UI (app/, features/, components/)
  → Content services  lib/content/services/   ('use cache' + cacheTag + cacheLife)
    → Port            lib/content/ports/content-repository.ts
      → Adapter       lib/cms/sanity/          (GROQ + mappers — the ONLY Sanity-aware code)
        → Sanity
```

- **Domain models** (`lib/content/domain/`) are plain serializable types; rich text crosses the boundary as a normalized AST, images as a normalized `Image` (URL, dimensions, blur placeholder).
- **Caching**: every read is cached at the service level and tagged (`lib/content/cache-tags.ts`). A Sanity webhook hits `/api/revalidate`, which maps document types to tags and calls `revalidateTag` — content updates appear in seconds with zero redeploys and ~zero runtime CMS requests. `cacheLife('days')` self-heals missed webhooks.
- **Swapping CMS**: implement `ContentRepository` in `lib/cms/<new-cms>/` and return it from `lib/content/repository.ts`. Nothing else changes (an ESLint boundary rule enforces this).

## Getting started

```bash
pnpm install
cp .env.example .env.local
```

1. **Create a Sanity project** (free): `pnpm dlx sanity@latest init --bare` or via [sanity.io/manage](https://www.sanity.io/manage) → note the **project ID**, keep dataset `production` (public).
2. Fill `.env.local`: `NEXT_PUBLIC_SANITY_PROJECT_ID`, plus a **write token** (`SANITY_API_WRITE_TOKEN`, Editor role — only used for seeding, never deployed).
3. In sanity.io/manage → API → **CORS origins**: add `http://localhost:3000` (with credentials).
4. **Seed** placeholder content (idempotent, uploads placeholder images + a résumé PDF):
   ```bash
   pnpm seed
   ```
5. Run it:
   ```bash
   pnpm dev        # site on :3000, Studio on /studio
   ```

All content — profile, projects, posts, experience, skills, résumé PDF, SEO, navigation — is edited in the Studio, never in code.

### Scripts

| Script | What it does |
|---|---|
| `pnpm dev` / `build` / `start` | The usual |
| `pnpm lint` / `typecheck` | ESLint / `next typegen` + `tsc` |
| `pnpm seed` | Seed the Sanity dataset with realistic placeholder content |
| `pnpm exec tsx --env-file=.env.local scripts/dump-content.ts` | Adapter smoke test — prints normalized domain data |

## Deployment (Vercel Hobby)

1. Push to GitHub; import the repo in Vercel (CI runs lint/typecheck/build on PRs).
2. Set the env vars from `.env.example` (**never** `SANITY_API_WRITE_TOKEN`).
3. Add **Upstash Redis** via the Vercel Marketplace (visitor counter + contact rate limiting — both fail soft without it).
4. [Resend](https://resend.com): free API key for the contact form (`RESEND_API_KEY`, `CONTACT_EMAIL_TO/FROM`).
5. GitHub section: fine-grained PAT with public-repo read (`GITHUB_TOKEN`, `GITHUB_USERNAME`) — fails soft without it.
6. In sanity.io/manage: add your production URL to CORS origins, and create the **webhook**: POST `https://<your-site>/api/revalidate`, dataset `production`, projection `{_type, "slug": slug.current}`, secret = `SANITY_REVALIDATE_SECRET`.

## Feature map

- ⌘K command palette (global search over pages/projects/posts + actions), `g`+key navigation chords, `?` shortcut help
- Fully static shells (Cache Components) with one deliberate dynamic hole (visitor counter)
- RSS (`/feed.xml`), sitemap, robots, JSON-LD (Person, WebSite, BlogPosting, SoftwareSourceCode), per-page OG images
- Blog with Shiki code highlighting, reading time, TOC scroll-spy, reading progress
- Contact form: RHF + Zod v4, honeypot + timing check, Upstash rate limit, Resend delivery
- GitHub stats, latest repos, SVG contribution graph (hourly cache)
- Dark-first theming, `prefers-reduced-motion` respected everywhere, keyboard-first a11y
