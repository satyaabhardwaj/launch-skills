# Phase 2: choose the stack by evidence (NEW mode, 20 minutes)

Hosting is fixed unless the evidence forbids it: **Vercel (web) + Supabase (Postgres, Auth, Storage, RLS)**, free
tiers. Choose the rest.

## 2.1 Candidates
Always score these three, plus one the research suggests if different:
| Id | Stack | Best for |
|---|---|---|
| S1 | Next.js (App Router) + TypeScript + Tailwind + shadcn/ui + Supabase (supabase-js, RLS) + zod + TanStack Query/Table + Vitest + Playwright | CRMs, dashboards, SaaS, portals, marketplaces: the default |
| S2 | S1 frontend + FastAPI (Python) service for heavy logic / AI / data jobs + Supabase Postgres via SQLAlchemy/Alembic | heavy computation, ML, PDF/Excel processing, existing Python know-how |
| S3 | Expo (React Native) + Supabase + a small Next.js admin | mobile-first products |
| S4 | SvelteKit or Remix + Supabase | very content-heavy or minimal-JS sites |

## 2.2 Score (0-10 each; weight in brackets) → STACK.md
| Criterion | Weight |
|---|---|
| Fit for this product's data and workflows (relational? realtime? files? offline?) | 3 |
| Runs fully on Vercel Hobby + Supabase Free (function limits, cron limits, body size, storage) | 3 |
| Security by default (auth, RLS, CSRF, typed inputs) | 2 |
| Testability (unit + e2e tooling maturity) | 2 |
| Speed to build and test in this session | 2 |
| Maintainability and hiring (popularity, docs, long-term support) | 1 |
| What the researched leaders / open-source peers use | 1 |
Total = Σ score × weight. Highest wins; ties go to S1. Write the table, the winner, and one sentence on why each loser
lost.

## 2.3 Fixed choices inside any stack
- TypeScript strict; zod for every input crossing a boundary; ESLint + Prettier; Vitest; Playwright; axe-core.
- Supabase: Postgres + RLS on every table; Auth (email + magic link/OTP; passwords ≥ 12, ≥ 16 for staff tools);
  private Storage buckets with signed URLs; migrations in `supabase/migrations` (or Alembic for S2).
- Money: integer minor units (cents/paise) in `bigint`; one money module; never floats.
- Dates: `timestamptz` in the DB; the user's time zone on screen; one date helper.
- Region: closest to users for BOTH Supabase and Vercel functions (e.g. India: Supabase `ap-south-1` + Vercel `bom1`; EU: `eu-central-1` + `fra1`;
  US East: `us-east-1` + `iad1`).
- Background jobs: Vercel Cron (Hobby = at most once a day per job; more often needs Pro → write it in REPORT.md) or
  Supabase `pg_cron` (free, runs inside the database: use it for frequent jobs on the free tier) or Supabase Edge
  Functions on a schedule.
- Uploads > 4 MB: browser → Supabase Storage directly with a signed upload URL (Vercel bodies cap at 4.5 MB).
- Error tracking: Sentry free tier only if the owner gave a DSN; otherwise structured logs.

## 2.4 Limits to design around (free tiers; check current docs quickly, they change)
Vercel Hobby: non-commercial use, function max duration limited, 4.5 MB request body, daily crons only.
Supabase Free: 2 active projects/org, ~500 MB database, ~1 GB storage, pauses after a week idle, no PITR backups.
Write every limit that matters for this product into STACK.md and REPORT.md ("when you grow, you will need …").
