# Phase 3: project memory (10 minutes, then kept current the whole session)

The run must survive a restart, a context compaction, a pause until tomorrow, or a different engineer. Memory lives in files.

## Files at the project root (templates in `templates/`)
| File | Holds | Updated |
|---|---|---|
| CLAUDE.md | what the product is, stack, how to run/test/deploy, folder map, business rules, decisions, what is not done | end of every phase |
| ANSWERS.md | the owner's kickoff answers + defaults | Phase 0 only |
| DECISIONS.md | every choice made without asking: date-time, choice, why, how to undo | each decision |
| PROGRESS.md | time plan; every task TODO/DOING/DONE/BLOCKED + time; every cloud command run | each task |
| AUDIT.md | (EXISTING) ID, Severity, File:line, Fix, Proof, Status | each fix |
| BUGS.md | id, page, role, steps, expected, actual, screenshot, cause, fix, test | each bug |
| QA_MAP.md | every route × role × clickable / form / upload, with counts | Phase 5 |
| SECURITY.md | the checklist with result and proof per line | Phase 6 |
| RUNBOOK.md | deploy, rollback, restore, pause jobs, get an admin in | Phase 8 |
| RESEARCH.md, STACK.md | (NEW) Phases 1-2 | once |
| PRODUCTION_SNAPSHOT.md | (EXISTING) what production runs now; rollback targets | Phase E |
| REPORT.md | the handoff | LAST |

## Rules
- **Proof or UNVERIFIED.** Every DONE carries proof: a test name, command output summary, or request + status.
  Anything not proven is written UNVERIFIED with the reason.
- Never put secrets or personal data in any of these files.
- `.local/` holds everything private (backups, screenshots, test logins, HAR files) and is gitignored.

## Cross-project memory
- Read `~/.claude/projects/*/memory/MEMORY.md` and the owner's other projects' CLAUDE.md files (read-only) for
  lessons; `references/lessons-learned.md` collects the ones already known. Apply them.
- At the end of Phase 3, write one memory file in this session's memory directory: the project's name, folder, live URL
  (later), and "read CLAUDE.md first"; add its line to MEMORY.md.
- At the end of the session, add any NEW general lesson (a trap that cost > 30 minutes) to
  `~/.claude/skills/day-launch/references/lessons-learned.md` so the next project benefits. Facts only, no
  client data.

## Time plan (write into PROGRESS.md now: scale to the owner's budget, in chunks of 45-60 minutes)
Shares of the budget below; if the budget cannot hold everything, say what fits today and what moves to the next
session (`/day-launch resume`). Never cut tests silently. At 80% of the budget stop starting new work.
NEW, 10 h: research 1:30 · stack 0:20 · memory 0:10 · build 4:00 · test 2:00 · security 0:45 · cleanup 0:30 · deploy
0:30 · handoff 0:15.
EXISTING, 10 h: snapshot 0:20 · fixes 5:00 · site test 3:00 · cleanup 0:45 · deploy prep 0:30 · deploy (at the owner's
quiet hour, after their yes) 0:30 · handoff 0:15.
