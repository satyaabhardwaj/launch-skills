# Phase 4: build (NEW) / fix (EXISTING)

## 4.1 NEW: scaffold (30 min)
1. `git init`, `.gitignore` FIRST (node_modules, .next, .env*, .local/, coverage, playwright-report, test-results,
   *.dump, *.sql.gz). Branch `build/<date>`.
2. Scaffold the chosen stack (S1: `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir
   --import-alias "@/*" --use-npm`; then shadcn/ui, zod, @tanstack/react-query, @supabase/supabase-js,
   @supabase/ssr, vitest, @playwright/test, @axe-core/playwright).
3. Scripts in package.json: `dev` bound to 127.0.0.1, `build`, `start`, `typecheck` (tsc --noEmit), `lint`, `test`
   (vitest run), `e2e` (playwright test), `check` (all of them).
4. CI `.github/workflows/check.yml`: install, typecheck, lint, unit tests, build; a second job with a Postgres service
   running migrations + DB tests; Playwright against the built app with a local Supabase if feasible.
5. Supabase LOCAL first: `supabase init`, `supabase start` (needs Docker; if Docker is unavailable or out of disk, use
   a local Postgres from Homebrew or `pgserver` and run migrations with psql). Build and test against local.
6. Create the cloud project (only now, NEW mode, free slot available): `supabase projects create` in the chosen
   region; save its DB password only in `.env.local`; `supabase link --project-ref <new>`. Do not push migrations
   until Phase 8.

## 4.2 NEW: data model and security first (45 min)
- Migrations: one per change, additive, reversible (write the down part as a comment or separate file), never edited
  after being applied anywhere.
- Every table: `id uuid default gen_random_uuid()`, `created_at`, `updated_at` (trigger), `created_by`, soft delete
  (`deleted_at`) for business records, `org_id`/`owner_id` where multi-tenant.
- RLS ON for every table, policies per role (select/insert/update/delete separately). A `roles`/`memberships` table,
  not roles in client-editable metadata. Service-role key used only on the server, only where RLS cannot express it.
- An `audit_log` table written by triggers or server code for money changes, permission changes, deletes.
- Indexes for every foreign key and every filter the screens use.
- Seed: clearly fake data (`Test Client 01`, `+91 90000 00001`), never real people.

## 4.3 NEW: each MVP flow (repeat per flow)
schema → server logic (route handler / server action with zod + auth check + permission check) → screen → unit tests
→ e2e test → full `check` → commit "flow: <name>". Mark it in PROGRESS.md.

## 4.4 Quality bar for EVERY screen (both modes)
- Loading, empty (with a helpful message and an action), and error states.
- A failed refresh never wipes data already on screen: show a small "offline, retrying" banner instead.
- Forms keep their input after a validation error, a network error, or a session expiry (save a draft locally, show
  sign-in, return to the same page with the draft).
- No double submits: button disabled while pending; server idempotency key for creates and money actions.
- No duplicate or looping API calls: React Query with sensible `staleTime` (≥ 30 s for lists), requests cancelled on
  unmount, polling paused while editing and when the tab is hidden, conditional GET (ETag/revision → 304).
- Saves address records by id, never by row index or position.
- Conflicts: optimistic concurrency (revision/updated_at check) → a clear "someone else changed this" message; one
  automatic retry only for saves safe to repeat.
- Error boundaries: `error.tsx` per route group, `global-error.tsx`, `not-found.tsx`.
- Works at 375 px and 1440 px; tap targets ≥ 40 px; wide tables scroll sideways; keyboard usable; labels on inputs;
  alt text; contrast AA.
- Titles, favicon, metadata, Open Graph set to the product (no "Create Next App", no Vercel/Next default icons).

## 4.5 EXISTING: fixing
- Order from `existing-app.md` E.6. One fix = failing test first → fix → test green → area suite green → commit
  "fix(<id>): <what>" → AUDIT.md row with proof.
- Small, local changes; no rewrites, no renames across the codebase, no new frameworks.
- After each group of fixes: reviewer subagent on that group's diff; fix confirmed findings.

## 4.6 Both: outside systems
- Every integration has a mode switch (`off` / `dry_run` / `live`), default `dry_run`, read at call time, and a
  "paused" master switch. Tests run against fakes. Nothing goes live in this session.
- Outbound writes go through an outbox table: queued → sending (claimed with `FOR UPDATE SKIP LOCKED`, committed) →
  sent / retry with back-off / unknown (answer lost: reconcile before any resend) / failed (refused: needs a person).
  Several changes to one record merge. A newer change supersedes an older unsent one. Creates are never sent twice.
- Inbound pulls are incremental (modified-since), resumable (save the cursor; stop cleanly before the function time
  limit; the next run continues), never overlapping (transaction-level advisory lock or a lease row), and never
  overwrite a CRM change that has not been sent yet (re-apply every unsent field after a pull).
- Show "Last synced <time>" on the screens that depend on it; alert when a sync fails or has not run for 2 intervals.

Money and data rules: `references/money-and-data.md`.
