# Lessons already paid for (apply from the first line; add new ones at the bottom, facts only, no client data)

## Hosting and infrastructure
- Vercel request bodies cap at 4.5 MB: uploads go browser → Supabase Storage with a signed upload URL.
- Vercel Hobby crons run at most once a day per job; sub-daily schedules need Pro (paid) or Supabase `pg_cron`.
- Vercel functions have a max duration (300 s on configured Pro/fluid; less on Hobby): long jobs must save a cursor,
  stop cleanly before the limit and resume on the next run.
- No background threads or in-process clocks on serverless: every schedule is a cron hitting an authenticated
  `/api/jobs/*` endpoint (`CRON_SECRET`). Turn clocks off when `VERCEL` is set and under tests.
- Pin Vercel functions to the database's region (e.g. Supabase Mumbai → `bom1`, Frankfurt → `fra1`); cross-region adds ~200 ms per query.
- Supabase transaction pooler (port 6543): set `prepare_threshold=None` on psycopg; session advisory locks do not
  work — use `pg_advisory_xact_lock` or a lease row.
- Supabase free tier: 2 active projects per org, pauses after a week idle, no point-in-time recovery.
- Docker Desktop's disk can fill silently; keep a non-Docker local Postgres fallback (Homebrew postgres or `pgserver`).
- Moving a project folder breaks `.venv/bin/*` shebangs (they hold the old path): recreate the venv or fix with sed.
- A package pin can lack a wheel for this Mac (e.g. cryptography); install the nearest available and note it.
- macOS has no `timeout` command; run long commands in the background instead.
- Production builds (`next build && next start`) for testing: `next dev` compiles each page on first open (up to 12 s)
  and hides real performance.

## Money and dates
- Store money as integer minor units (cents/paise); split with largest remainder; one module; JS/Python parity test.
- Tax may apply only to part of a total (e.g. only the invoiced part): make the base explicit in code and tests.
- Payment-plan dues must include the first (booking) share and be cumulative; re-derive on any total/plan change.
- `toISOString()` gives the UTC day: in time zones ahead of UTC, just after midnight it shows yesterday. Use the user's local day on screens
  and a business-time-zone helper on servers (no `date.today()` on UTC servers).
- Record the owner and date at the moment of closure; later owner changes must not move past incentives.

## Outside sync (CRMs, ERPs, accounting tools)
- Pull incrementally by the remote's modified time, all modules the app reads, resumable, non-overlapping; one hourly pull is
  usually enough and saves API quota.
- Push through an outbox; claim rows with `FOR UPDATE SKIP LOCKED`; never resend a create whose answer was lost —
  reconcile first; dry run by default; a master "paused" switch.
- A pull must re-apply every unsent local change (not just one field), or it silently wipes the user's work.
- After a send, remember what was sent so the next pull does not echo it back as a remote change.
- Verify lookup field names against real records (a field that looks right by name may not be the
  one real records use; check a sample of real records) before writing a mapping.
- Two simultaneous submits of the same closure can queue two creates: lock the parent row and drop older unsent
  creates.
- Test suites can switch a push to live through env vars while a background clock runs: clocks off under tests, fakes
  for every outside call.

## Screens
- Save grid edits by record id, never by row index (sorting/filtering moves rows).
- A full-page error on a failed poll wipes work: show a banner when data exists.
- A 401 mid-form must keep the draft and return the user to the same page after sign-in.
- Pause polling while a cell is being edited or a paste runs; batch multi-cell pastes into one request.
- CSS zoom density tricks (e.g. 75%) break phones: apply only at ≥ 1024 px.

## Security
- Check the session before ANY file operation (an upload route once deleted files before checking login).
- "No login" local conveniences must be impossible outside development on 127.0.0.1.
- Rate-limit per IP and per account; a global limiter lets one script lock everyone out.
- Four-eyes on money approvals: the submitter can never approve or confirm.
- OTP/email senders must be on a verified domain in production; keep a tested break-glass admin path.

## Process
- CI and Dockerfiles rot when folders are deleted: CI must build what exists (check it after any restructure).
- Uncommitted migrations from other sessions: commit them (or confirm ownership) before deploying anything.
- Every fix needs a failing test first; every claim needs proof; otherwise write UNVERIFIED.

## Added later
- A CSS `zoom` on the root (a "density" setting) also shrinks `100dvh`: full-height pages need `calc(100dvh / zoom)`, and
  the zoom must be limited to wide screens or phone text becomes ~11 px.
- Reading a JSON column of every row to sort a list is slow at 40k rows (16 s): keep a slim copy table kept by a trigger.
- An end-to-end script that leaves rows behind can break unrelated tests later (a fake outside service picked them up):
  the script must clean its own data, and the test copy must be separate from the owner's database.
- A login rate limit per address will fail suites that sign in often: give each test app its own client address, and
  let browser scripts sign in once and reuse the session.
- Escape must close menus from anywhere (a window keydown listener while open), or an invisible click-catcher overlay
  blocks the whole page after a mouse click.
- A hidden in-app browser pane can return stale screenshots: verify visuals with headless Playwright screenshots.
- Read-only finder agents + one adversarial verifier per area made a safe clean-up list (48 of 82 proposals confirmed,
  every backend "optimisation" refuted); apply the confirmed items in the verifiers' stated order with tests between.
- Safety guards in QA scripts (refuse to run unless pointed at the test copy) prevent test data in the owner's database.
- gstack's "careful" hook asks for confirmation on `git checkout --`, `rm -rf` and kill loops even in bypass mode:
  avoid those commands in unattended runs.
