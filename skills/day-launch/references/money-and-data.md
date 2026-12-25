# Money and data correctness (both modes; check every line that applies)

## Money
- [ ] Amounts stored as integers in minor units (cents, paise, pence…), `bigint`. No floats anywhere money is added, split,
      taxed or compared. Displays format from integers.
- [ ] ONE money module per language (e.g. `src/lib/money.ts`, `backend/money.py`) with: parse, format, add, split by
      percentages (largest remainder so parts sum exactly), tax, rounding rule (state it: half-up to the smallest unit).
- [ ] JS and Python (if both exist) give identical results: a parity test over ≥ 10,000 random cases.
- [ ] Every rule has a test with HAND-WORKED numbers written in the test (e.g. "order 100,000.00; tax 18% on the
      taxed part only; 20,000.00 paid outside the taxed channel → taxed part 80,000.00, tax 14,400.00, total payable
      114,400.00; 50% deposit of the taxed total = 47,200.00").
- [ ] Tax applied to exactly the right base (e.g. VAT/GST/sales tax only on the invoiced part) and shown separately.
- [ ] Payment plans: shares sum to 100%; dues are cumulative from the first share; a stage opens only when its
      cumulative due is met; dues re-derived whenever the total or plan changes.
- [ ] Limits: amount ≤ 1e11 minor units (or a business cap), percentage 0-100, part ≤ total, no negatives unless a refund
      type; NaN/Infinity/empty/"1,00,000"/"1e5" parsed identically on client and server, or refused.
- [ ] Approval chains enforced on the SERVER (e.g. submitter → manager → finance), in order, with **four-eyes**: the
      approver or confirmer can never be the submitter (403).
- [ ] Money that must not leave (e.g. off-invoice parts) is filtered out of every outbound payload; a test
      asserts the exact payload.
- [ ] Idempotency keys on payment creation; webhooks verified by signature and safe to receive twice.
- [ ] Every money change writes an audit row (who, when, before → after, reason).
- [ ] Incentives/targets: counted by the date and owner fixed at closure (record them), so later edits elsewhere do not
      move past months.

## Dates
- [ ] One date helper on the server in the business time zone (one setting, e.g. `BUSINESS_TZ`); no `date.today()` / `new Date()` day math
      on servers (they run in UTC).
- [ ] Screens show the user's own day (`toLocaleDateString("en-CA")` for YYYY-MM-DD), never `toISOString()` for a
      date (in any time zone ahead of UTC, just after midnight it is still yesterday in UTC).
- [ ] Cron schedules written in UTC with the local meaning in a comment (e.g. `30 3 * * *` = 09:00 at UTC+5:30).
- [ ] Tests at midnight boundaries, month ends, leap day, DST changes where the business has them.

## Data integrity and concurrency
- [ ] Unique constraints where the business says "one" (a customer by normalised phone / email; one order per
      deal…); inserts use `INSERT … ON CONFLICT`. Existing duplicates: LIST them, never merge in this session.
- [ ] Row locks (`SELECT … FOR UPDATE`) at the start of read-modify-write flows (closures, payments, order opening);
      a test runs two at once and proves exactly one effect.
- [ ] Optimistic revision checks for documents edited in screens; no last-write-wins over someone else's change.
- [ ] No database transaction held open during a network call or upload.
- [ ] Deletes are soft (bin + restore) for business data; hard deletes only for test data.
- [ ] Imports and syncs: counts and money totals reconciled before vs after (`reconcile` script, read-only).
- [ ] Migrations: additive, reversible, tested upgrade → downgrade → upgrade on a copy.
- [ ] Postgres via a transaction pooler (Supabase 6543): `prepare_threshold=None` (psycopg) / no prepared statements;
      no session-level advisory locks (use `pg_advisory_xact_lock` or a lease row).
- [ ] SQLAlchemy `hide_parameters=True`; no exceptions with row data printed to logs.
