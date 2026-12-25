# Phase 8: deploy through gates, with backup and automatic rollback

Only after Gate 1 and Gate 2 pass AND the owner answers "Deploy now?" with yes. Real users are online in the daytime:
suggest the quietest hour (fewest requests in the last 7 days from production logs, read-only) and never deploy in the
owner's peak hours (ANSWERS.md). Wait for any running job (sync batch, import, cron run) to finish first. Tell the owner
what users may notice. If the gates do not pass before the time budget ends: no deploy, production stays as it was,
say why in REPORT.md.
If ANY gate or step fails: stop this phase, leave production as it was (or roll back), write why, go to Phase 9.
Never retry a failed production step more than once. Log every cloud command in PROGRESS.md.

Before each numbered production step, ask the owner "Go with <step>?" and wait. Migrations must be additive AND
backwards-compatible (the old code keeps working against the new schema while the deploy rolls out).

## Gate 1: the code is ready
- Every task DONE, or BLOCKED for reasons that do not affect production.
- Full suite green three runs in a row (typecheck, lint, unit, DB, e2e).
- Site test ended with two clean full passes.
- Security checklist: no Critical/High open; secret scan clean (tree + history).
- Reviewer subagent approves the whole branch diff (no Critical/High open).

## Gate 2: nothing on production will break
- Every env var the new code REQUIRES already exists in the target environment (`vercel env ls`, names only), or
  (NEW mode) has been added to the NEW project. New optional settings default to OFF.
- Migrations are additive only (new tables, columns with defaults/nullable, indexes CONCURRENTLY where possible),
  each with a working downgrade, tested upgrade → downgrade → upgrade on the local copy. Any drop/rename/rewrite of
  data → no deploy (write it for the owner).
- Outside integrations stay dry run / test mode in the target environment.
- Region pinned next to the database (`"regions": ["<id>"]` in the Vercel config, e.g. `bom1` for Supabase Mumbai, `fra1` for
  Frankfurt, `iad1` for us-east-1).
- Cron schedules valid for the plan (Hobby: at most daily per job; anything more frequent → use Supabase `pg_cron`
  or mark it for the owner; never upgrade).

## NEW mode steps
N1. Push migrations to the NEW, EMPTY Supabase project (`supabase db push`), then run the advisors (read-only).
N2. Storage buckets (private) and Auth settings (site URL = the Vercel URL, redirect URLs) via migrations/config;
    anything only the dashboard can set → listed in REPORT.md for the owner.
N3. Push the branch to the NEW private GitHub repo; create the Vercel project (Hobby), link the repo or deploy with
    the CLI; set env vars on the NEW project for preview + production (values piped, never printed); pin region.
N4. `vercel deploy` (preview) → read-only smoke + the full e2e suite against the preview with TEST accounts created
    for the preview database only (NEW project has no real users yet, so the full suite is allowed here).
N5. `vercel deploy --prod` → smoke suite on production → `vercel logs` clean → write the live URL in CLAUDE.md and
    REPORT.md.
N6. Create the owner's first admin login: invite by email through Supabase Auth (they set the password), or write the
    exact steps in REPORT.md. Never set their password.

## EXISTING mode steps
L1. **Backup:** full production backup (schema + data) with `supabase db dump` (and `--data-only`) or `pg_dump`
    into `.local/backups/prod-<timestamp>/`. **Verify** by restoring into a local scratch database and comparing
    row counts per table with production (read-only counts). Cannot make AND verify → STOP, no deploy.
L2. **Migrations:** only if production is behind AND the migration URL already exists on this Mac. Upgrade to the new
    head; confirm with the read-only migration list. Any error → downgrade to the previous level, STOP.
    Needed but no URL → STOP, no deploy.
L3. **Preview:** `vercel deploy` for each project (backend first, then frontend). READ-ONLY smoke suite against the
    preview URLs. Fail → STOP.
L4. **Production:** `vercel deploy --prod` backend, wait for ready, then frontend. Record new deployment ids.
L5. **Verify now, after 15 minutes and after 30 minutes** (watch `vercel logs` for the whole 30 minutes): read-only smoke suite; health (liveness + readiness); `vercel logs` shows no
    new error types vs PRODUCTION_SNAPSHOT.md; cron endpoints answer with integrations still dry; the next scheduled
    pull/job runs successfully; reconcile (read-only counts and money totals) matches the backup.
L6. **Automatic rollback** if anything in L5 fails: `vercel rollback` / `vercel promote <snapshot id>` for every
    project; migration downgrade if L2 ran; smoke suite on the old version; everything at the top of REPORT.md,
    and tell the owner in chat at once. Rollback fails → URGENT.
L7. Never switch an integration to live, never resend a backlog, never import or merge production data in this session.

## Things that always wait for the owner (write them in REPORT.md "Your checklist")
Paid plans or add-ons (with price and why), a custom domain/DNS, switching any integration to live, resending a
backlog, merging duplicates, importing data into production, real user logins (temporary passwords handed over by the
owner), production email sender domain verification, rotating any key that was exposed.
