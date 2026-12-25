# Phase 5: full site test, everything at least 10 times (LOCAL copy only)

Nothing may be left unclicked, unfilled or unuploaded. Done = two full passes in a row with zero new bugs.

## 5.0 Guard
Every run starts with `bash ~/.claude/skills/overnight-launch/scripts/guard-base-url.sh "$BASE_URL"`. Not OK → stop.
The app under test is a PRODUCTION build (`next build && next start`), outside credentials blank, dry-run on.

## 5.1 Logins per role
One test account per role on the local copy (admin, each staff role, a customer/end user, a read-only role, a
signed-out visitor). Passwords in `.local/qa/logins.txt` only. Playwright `storageState` per role in `.local/qa/`.

## 5.2 Map everything → QA_MAP.md
- Every route in the app (`src/app/**/page.tsx`, API routes, dynamic segments with real ids from the copy).
- Per role: which pages are reachable, which must be refused.
- Per page: every clickable (buttons, links, tabs, chips, menus and each menu item, dropdown options, checkboxes,
  radios, switches, table headers / sort / filter, pagination, grid cells, drag handles, dialog controls, keyboard
  shortcuts), every form and field, every upload control.
- Use `templates/playwright/crawl-map.ts` to auto-list clickables per page per role, then add what it cannot see
  (hover menus, right-click, keyboard shortcuts, drag-and-drop). Counts per page. Nothing unmapped.

## 5.3 Click everything ≥ 10 times (`templates/playwright/click-everything.spec.ts`)
Per role × page × viewport (1440 px and 375 px): click every mapped clickable at least 10 times in varied orders,
again after reloads; open and close every dialog and menu; pick every dropdown option; toggle every switch; sort and
filter every column. Destructive buttons (delete, approve, send) are clicked too, on the LOCAL copy, with data that
is safe to lose. Record per action: console errors, page errors, failed requests (4xx/5xx except expected
401/403/404), blank screens, spinners > 10 s, layout overflow (scrollWidth > clientWidth on body), anything > 3 s,
duplicate identical requests within 1 s. Failures: screenshot + trace to `.local/qa/`.

## 5.4 Every workflow ≥ 10 times, per allowed role, different data each run
List the workflows in QA_MAP.md (NEW: each MVP flow; EXISTING: from the profile). For each run use generated data
(names with Unicode/Hindi/emoji, long text, zero, large numbers, past/future dates). After each run CHECK STATE, not
just screens: database rows, money sums against hand-worked values, audit rows written, the outbox holding exactly
the expected rows (no duplicates, right fields, nothing forbidden in the payload).
Always include: sign up, sign in, wrong password, password reset, MFA/OTP (email captured locally), sign out, idle
sign-out, session expiry mid-form (draft rescued), signed-out access to every protected URL (→ login), each role
trying every other role's URLs and APIs (→ 403/404).

## 5.5 Every upload ≥ 10 times, per upload control
Valid file of each allowed type (JPG, PNG, WebP, HEIC, PDF, and any doc types allowed); just under and just over the
size limit; a renamed .exe/.html/.svg/.js; an empty file; a corrupt PDF; Unicode and 200-character file names; 10
files in a row; the same file twice; remove and re-upload; upload to a record the role may not touch (refused).
Check: stored in the private bucket, listed, opens inline only if safe type, otherwise downloads, refused with a clear
message when it should be, no orphan file after a refused/failed save.

## 5.6 Every form
Valid; each required field empty; boundaries (0, negative, max, max+1, 100.01%, 256-char text, midnight dates);
special characters; formula/script text (`=1+1`, `<script>`, `' OR 1=1 --`); double-click submit; submit offline;
submit after session expiry. Each saves exactly once or refuses with a clear message; input is never lost.

## 5.7 Nothing default or unfinished
Search code AND rendered pages for: lorem, TODO, FIXME, coming soon, placeholder, sample/dummy/test labels, John Doe,
example.com in UI, default Next/Vercel icons, titles and favicons, broken images, links to localhost or prototypes,
empty states with no message, unlabelled icon buttons, missing alt text, console.log noise. axe-core on every page
(no serious/critical). Fix all.

## 5.8 Two people at once
Two browsers (pairs of roles) editing the same record, payment, approval and grid cell at once, also while a sync job
runs. No lost writes, no duplicates, a clear conflict message.

## 5.9 Performance and load
- Lighthouse (mobile + desktop) on the main pages of the local production build: performance and accessibility ≥ 90.
- API timings: list the 10 slowest endpoints (p50/p95) before and after fixes.
- Requests per page before and after (count from Playwright).
- Load: 15 simultaneous users for 10 minutes (k6 or a Playwright/Node script), mixed reads and writes: no lost
  writes, no 5xx, p95 < 1 s locally.

## 5.10 Bug loop
Every problem → BUGS.md (id, page, role, steps, expected, actual, screenshot path) → failing test → fix → test green →
rerun the affected suite. When the list is empty: rerun ALL of 5.3-5.8. Done only after two full clean passes in a
row, or when the time plan says stop (then list what is left in MORNING.md).
If `/qa` or `/god-test` skills are installed, run them against the LOCAL copy as an independent final check.
