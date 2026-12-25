# Phase E: an app that is already live (EXISTING mode)

## E.1 Read before touching anything
CLAUDE.md, README, docs/ (deployment, security, operations, handoffs), deploy configs (vercel.json, vercel.*.json,
Dockerfile, CI workflows), env examples, the migration folder, `git log --oneline -20`, `git status`. Other sessions
may have committed recently: work from the current code, never from line numbers in a prompt.

## E.2 Save the uncommitted work
`git status`. If there are changes: commit them as "WIP before overnight run" (after secret-scan), then
`git switch -c overnight/<date>`. Never push (unless allowed), never merge to main. If the owner said another session
owns some files: leave those files out of every commit and note it.

## E.3 Production snapshot → PRODUCTION_SNAPSHOT.md (read-only commands only)
- For EVERY Vercel project of this app: latest production deployment id, URL, git commit, created time
  (`vercel ls <project>`, `vercel inspect <url>`). **These ids are the rollback targets.**
- Env var NAMES per environment (`vercel env ls`), no values.
- Database migration level (`supabase migration list` or the app's migration tool's read-only "current").
- Cron jobs and their schedules as deployed (`vercel inspect`, config files).
- Last 24 h of production errors (`vercel logs`): group by message; no personal data. Every real error → BUGS.md.
- Outside integrations and their mode (dry run / live) as configured (by NAME of the variable, not value).

## E.4 Local test copy
- Copy the LOCAL development database (never production) into a new local database `<app>_overnight_test`.
- Run the app on separate ports (e.g. backend +10, frontend +10 from the owner's) as a production build, with blank
  outside credentials, local no-login modes OFF, background clocks set to the test values.
- Create one test login per role on the copy only; passwords in `.local/qa/logins.txt`.
- Never stop or change the owner's own running servers.

## E.5 Known problems → AUDIT.md
Load the owner's list (their prompt, an audit file, or a profile: `docs/overnight-profile.md` in the project, else `references/profiles/`). One row each: ID |
Severity | File:line | Fix | Proof | Status. Then run your own quick audit pass (subagents in parallel, each one area:
money, auth, uploads, database/concurrency, outside sync, screens/API calls) and add what they CONFIRM with a
reproduction. Unconfirmed suspicions go to AUDIT.md as "UNVERIFIED suspicion", not fixed blindly.

## E.6 Order of fixing
1. Clean base: migrations apply on an empty DB; CI builds what exists; tests cannot reach outside systems; clocks off
   under tests and serverless.
2. Money and data correctness. 3. The main business flow end to end. 4. Outside sync safety. 5. Security.
6. Screens (no lost work, fewer calls). 7. Data safety under concurrency. Then Phase 5 (site test).
