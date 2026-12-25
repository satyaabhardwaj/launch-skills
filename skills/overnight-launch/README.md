# overnight-launch

A [Claude Code](https://claude.com/claude-code) skill that takes a product from an **idea to a live, tested, secure
website overnight**, or hardens and redeploys an app that is **already live**, while you sleep.

You spend about 10 minutes answering its questions and logging in to GitHub, Vercel and Supabase. Then it works for
8-12 hours on its own, and leaves you a `MORNING.md` with the live link and everything it did.

## What it does

**NEW mode (an idea):**
1. Asks every question up front and gets you logged in.
2. Researches the competing products on the public web, from open source and small tools up to enterprise ones.
3. Scores candidate tech stacks and picks one, with the reasons written down.
4. Writes the project memory (`CLAUDE.md`, decisions, progress) so any session can carry on.
5. Builds the MVP, creating a Supabase database and a Vercel site on **free tiers only**.
6. Clicks every clickable, runs every workflow and every upload **at least 10 times**, as every role.
7. Runs a full security review, then cleans up and optimises.
8. Deploys through gates and writes the morning report.

**EXISTING mode (a live app):**
1. Records what production runs now: the rollback targets.
2. Fixes every known problem, each with a regression test written first.
3. Tests the whole site on a **local copy** (never production).
4. Deploys only inside a time window, through gates: verified backup, preview, smoke tests, automatic rollback.

## Safety rules it never breaks

- **Zero spend:** no plan upgrades, add-ons, domains or paid trials. Anything that needs money goes on your checklist,
  with the price.
- **Sacred CLIs:** an allow-list of commands, and only in the phase that allows them.
- **Testing never touches production.** A guard script refuses non-local test targets.
- **Outside systems stay dry run or test mode** (payments, CRM sync, email, SMS) until you switch them yourself.
- **Secrets are never printed or committed.** A secret scanner runs before every commit.
- **No questions after kickoff**, except for three defined urgent cases.

## Install

See the [main README](../../README.md). The daytime companion is [day-launch](../day-launch/SKILL.md).

Requirements: `node`, `git`, `gh`, `vercel`, `supabase`, `psql` and `pg_dump`; Docker is optional.
`scripts/preflight.sh` checks them and says how to install anything missing.

## Use

1. Open Claude Code in an empty folder (NEW) or in your app's folder (EXISTING).
2. Keep the machine awake: `caffeinate -dims` on macOS, with the charger plugged in.
3. Paste a prompt from [`LAUNCH-PROMPTS.md`](LAUNCH-PROMPTS.md), or type `/overnight-launch` followed by your idea.
4. Answer the questions and finish the browser logins, then leave it.

For an existing app, write a **profile** that holds its decisions, known problems and tasks. Copy
[`references/profiles/EXAMPLE-profile.md`](references/profiles/EXAMPLE-profile.md) to `docs/overnight-profile.md` in
your project.

## Layout

| Path | What |
|---|---|
| `SKILL.md` | Modes, phases, the 10 rules, how to work all night, definition of done |
| `references/` | One guide per phase, plus `sacred-rules.md`, `money-and-data.md` and `lessons-learned.md` |
| `references/profiles/` | Example project profile |
| `templates/` | MORNING, DECISIONS, PROGRESS, BUGS, QA_MAP, SECURITY, RUNBOOK and the other files it keeps |
| `templates/playwright/` | A crawler that maps every clickable, and a suite that clicks everything 10 times |
| `scripts/` | `preflight.sh`, `guard-base-url.sh`, `in-window.sh`, `secret-scan.sh` |

## Limits to know

- The free tiers have limits. Vercel Hobby is for non-commercial use and runs crons at most once a day. Supabase Free
  allows 2 active projects and has no point-in-time recovery. The skill works within these limits and tells you when
  you would need to pay.
- Browser logins and API keys still need you during the first few minutes.
- One night delivers a tested MVP. The rest goes on a prioritised "Later" list.

## License

MIT
