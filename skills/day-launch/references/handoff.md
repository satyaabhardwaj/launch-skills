# Phase 9: report and resume point (ALWAYS, last, even if the budget ran out or the owner said stop)

1. Stop the local test copy and any servers YOU started. Leave the owner's servers exactly as found.
2. Final `scripts/secret-scan.sh`; commit everything on the session's branch.
3. NEW mode: push the branch to the new private repo and open a pull request (`gh pr create`, body ends with the
   Claude Code attribution line); do not merge. EXISTING mode: do not push unless allowed in Phase 0.
4. Write REPORT.md from `templates/REPORT.md`. At most two pages, plain words, a non-developer can follow it:
   0. **URGENT** (only if something qualified).
   1. One line: **GO / NO-GO** and **DEPLOYED / ROLLED BACK / NOT DEPLOYED** (and why).
   2. Links: live URL, preview URL, repo/PR, Supabase project name and region. How to sign in (where the test logins
      file is; never passwords in REPORT.md).
   3. Production now (EXISTING): old and new deployment ids, migration level, backup name and restore-check result,
      smoke results, last successful sync time.
   4. What was built (NEW: MVP list with ticks) / fixed (EXISTING: each known problem DONE/BLOCKED with its test).
   5. Fix and task table: item, test, PASS/FAIL.
   6. Site test numbers: pages, clickables, workflows, uploads covered; total clicks; bugs found/fixed/open (BUGS.md
      ids); the two clean passes (or why not).
   7. Numbers before/after: test counts, Lighthouse, API p95, requests per page, bundle size, outside API calls/day.
   8. Security summary (SECURITY.md result) and anything still open.
   9. Every cloud command run in this session, with time and result. Commands I did not run (and why).
   10. Decisions taken without asking (link DECISIONS.md, list the top 5).
   11. **Your checklist** (things only the owner can do: paid plans with prices, domain, go-live switches, data
       merges, real logins, key rotation).
   12. UNVERIFIED items and why.
   13. Rollback steps a non-developer can follow (copy from RUNBOOK.md).
   14. "Later" list (NEW: from research; EXISTING: after-launch list).
5. Update CLAUDE.md and the session memory pointer; add new general lessons to `lessons-learned.md`.
6. Send the owner REPORT.md with SendUserFile if available, and say in chat: the result in one line and the
   **Resume here** point (next task id, what the owner owes: answers, logins, approvals). The next session runs
   `/day-launch resume`.
7. Then stop. Do not start new work after the handoff.
