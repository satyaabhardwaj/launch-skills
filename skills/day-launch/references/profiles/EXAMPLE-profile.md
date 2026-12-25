# Project profile: <App name> (EXISTING mode)

A profile tells the skill everything specific to one app, so the session needs no questions. Copy this file to
`docs/day-profile.md` in your project (the skill looks there first, then in `references/profiles/`), fill it in,
and start with: `/day-launch EXISTING profile=docs/day-profile.md`.

- **Unattended:** everything runs; items marked **[OWNER]** only go to REPORT.md "Your checklist".
- **Attended:** each **[GATE]** becomes a question at that moment; **[OWNER]** items are done together after a yes;
  **[WEEK 1]** items may follow launch if time runs out.

## The system
- Frontend: <framework, folder>. Backend: <framework, folder>. Database: <Postgres / Supabase / other, region>.
- Tests: <unit, integration, e2e tools and rough counts>. Lint/typecheck state at the start.
- Users and roles: <e.g. Admin, Manager, Staff, Accountant, Customer, Read-only>.
- Outside systems: <e.g. a CRM synced both ways, a payment provider, an email sender>, and the mode each is in now
  (off / dry run / test / live) and the variable that controls it (name only).
- Hosting: <where it is live>, which CLIs on this machine are linked to production (sacred).

## Read first
<the docs, configs and the 10-20 files that hold the core business logic>

## Decisions (already made; do not ask)
- D-1 <how to handle uncommitted work; branch name; push or not>
- D-2 <outside sync schedule, e.g. push 4×/day + on a key event; pull hourly, changes only; dry run in this session>
- D-3 <conflict rule, e.g. the remote system wins; mark `conflict`; alert an admin>
- D-4 <limit on calls to outside APIs in this session>
- D-5 <which database to copy for the local test copy; ports for the test copy>
- D-6 <features that stay off>
- D-7 <settings that need the owner's values stay OFF by default>
- D-8 <dev-only installs allowed>
- D-9 <legacy code that may be deleted once proven unused>
- D-10 <the owner's own servers/ports to leave alone>

## Hard limits (on top of sacred-rules.md)
<e.g. no writes to the outside CRM; the test copy has no real credentials; tests run with every clock off>

## Known problems (each must end DONE with a test, or BLOCKED with a reason)
| # | Problem | Task |
|---|---|---|
| 1 | <e.g. payment-plan dues leave out the deposit> | B1 |
| 2 | <e.g. one person can submit and approve the same payment> | B2 |
| 3 | <e.g. an upload route deletes files before checking login> | F1 |

## Tasks by group (use these ids in PROGRESS.md and AUDIT.md)
- **P. Production snapshot:** what to record (deployment ids per project, env var names, migration level, crons, errors).
- **A. Clean base:** migrations from empty, CI, clocks off under tests, dependency audit.
- **B. Money:** each rule with a HAND-WORKED example in its test. Example format:
  "Order 100,000.00; tax 18% on the taxed part only; 20,000.00 paid outside the taxed channel → taxed part 80,000.00,
  tax 14,400.00, total payable 114,400.00; 50% deposit of the taxed total = 47,200.00."
- **C. Main business flow:** the steps of the flow that earns money, and the races to guard (two submits at once).
- **D. Outside sync:** schedules (UTC with local meaning), retries, conflicts, alerts, what must never be sent.
- **E. Features kept off:** prove they are off.
- **F. Security:** the app-specific holes to close.
- **G. Screens:** lost-work and too-many-calls problems.
- **H. Data safety:** locks, duplicates (list, never merge), audit rows, permission tests, load test.
- **K. Full site test:** the workflows to run ≥ 10 times per role, with the state checks after each run.
- **I. Cleanup:** what may be deleted or split.
- **J. Deploy prep:** region, crons, env var names list, runbook, smoke suite, error tracking, reconcile script.
- **L. Deploy:** the quiet hours and peak hours, and anything app-specific to check after deploy (e.g. "the next hourly pull succeeds").

## [OWNER] / [GATE] items (asked at the moment, done together after a yes)
<paid plans with prices, production migrations run by the owner, data imports, real logins, go-live switches for each
outside system, backlog resends, duplicate merges>

## After launch (list only)
<improvements that are not needed for go-live>

## Final report (in REPORT.md)
<anything this app's owner wants beyond the standard handoff, e.g. schedules in UTC and local time, where alerts go>
