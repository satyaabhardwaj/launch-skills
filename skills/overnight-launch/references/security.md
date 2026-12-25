# Phase 6: security review (do not skip; record each line in SECURITY.md with PASS/FAIL/N.A. and proof)

## Authentication
- [ ] Every API route / server action checks the session FIRST, before reading the body, touching files or the DB.
- [ ] Passwords ≥ 12 (≥ 16 for staff/admin tools), checked against common lists; bcrypt/argon2 (or Supabase Auth).
- [ ] Rate limits per IP (real client IP from the trusted proxy header) AND per account on login, signup, OTP,
      reset, MFA; one attacker cannot lock out a real user globally.
- [ ] Email verification on; OTP/magic-link sender on a verified domain (not a shared test sender in production);
      a tested break-glass way to get an admin in if email fails (RUNBOOK.md).
- [ ] Forced password change on first login for accounts created by an admin.
- [ ] MFA available for admins (required if the owner said so).
- [ ] Sessions: HttpOnly, Secure, SameSite=Lax/Strict cookies; idle and absolute timeouts; logout invalidates server-side.
- [ ] Any "no login" development convenience is impossible outside development on 127.0.0.1 (test proves it).

## Authorization
- [ ] A permission test for EVERY role against EVERY API route with the expected status (200/403/404).
- [ ] No IDOR: changing an id in a URL/body never reaches another user's/tenant's record (tests).
- [ ] RLS on every table; tests sign in as user A and try to read/write user B's rows; anon key sees nothing private.
- [ ] Service-role key only on the server; never in `NEXT_PUBLIC_*`, client bundles, logs.
- [ ] Admin-only actions checked on the server, not just hidden in the UI.

## Input and output
- [ ] zod/pydantic validation on the server for every input; lengths capped; numbers bounded; enums checked.
- [ ] No string-built SQL; no `dangerouslySetInnerHTML` with user data; no eval.
- [ ] Spreadsheet/CSV exports neutralise formulas (prefix `'` for cells starting with = + - @).
- [ ] Redirects only to own paths (no open redirect).

## Files
- [ ] Type checked by magic bytes, not extension or client MIME; size limits per kind; private bucket; signed URLs
      with short expiry; served with `Content-Disposition: attachment` unless an image/PDF; PDFs inline under a
      sandbox CSP; SVG/HTML never served inline.
- [ ] A request can delete only files it uploaded itself; auth before any file operation.
- [ ] Large uploads go directly to storage (signed upload URL), not through serverless bodies.

## Transport and headers
- [ ] HTTPS only; HSTS; CSP (no unsafe-eval; nonces or hashes where needed); X-Frame-Options/frame-ancestors;
      X-Content-Type-Options; Referrer-Policy; Permissions-Policy.
- [ ] CORS locked to the app's own origin(s); Origin/Host checks on state-changing requests; CSRF protection for
      cookie auth.
- [ ] Health endpoints: liveness (no DB) and readiness (DB) split; exempt from Host checks if needed; no data in them.

## Secrets and supply chain
- [ ] `scripts/secret-scan.sh` on the tree AND `git log -p` (history); nothing found.
- [ ] `npm audit --omit=dev` and `pip-audit` (if Python): no High/Critical; lockfiles committed.
- [ ] No secrets in client env vars; env var NAMES documented in an example file without values.
- [ ] Error tracking scrubs personal data; logs carry ids, never names/phones/emails/amounts.

## Database
- [ ] Supabase advisors (security + performance, read-only) clean or explained.
- [ ] Roles: the app connects as a least-privilege role, not `postgres`.
- [ ] Backups: what the plan gives (free: none automatic beyond daily on some plans; write it in MORNING.md).

## Jobs and webhooks
- [ ] Cron endpoints require a secret (`CRON_SECRET` bearer); idempotent; never overlap.
- [ ] Webhooks verify signatures; replay-safe.

## Review
- [ ] Run `/security-review` and `/review` skills (if installed) on the full branch diff; a fresh subagent with only
      the diff and this checklist; fix every confirmed Critical/High; Medium → fix or explain.
