# launch-skills

Four [Claude Code](https://claude.com/claude-code) skills that build, test, harden and ship web apps, with safety rails.

| Skill | Use it when | What it does |
|---|---|---|
| [`/overnight-launch`](skills/overnight-launch) | You have an idea (or a live app) and a free night | Asks everything in the first 10 minutes, then researches, builds, tests, secures and deploys through gates on its own. Leaves a `MORNING.md` |
| [`/day-launch`](skills/day-launch) | You want the same work while you are around | Works to your time budget with short check-ins. Say pause, skip or deploy now at any point |
| [`/full-hardening`](skills/full-hardening) | Your app is live and has real users and data | Audits money logic, security, screens and data. Writes a regression test for every fix. Deploys only after a verified backup |
| [`/god-test`](skills/god-test) | You are about to merge, in any kind of project (website, API, command-line tool, library, app) | One command: runs it, tries to break it, fixes what it finds, runs your own tests, then reviews the code |

## Install

```bash
git clone https://github.com/satyaabhardwaj/launch-skills
mkdir -p ~/.claude/skills
cp -R launch-skills/skills/* ~/.claude/skills/
```

If you already have a skill with one of these names, back it up first: this overwrites it. Then open a new Claude Code
session in any project and type the skill's name.

`/god-test` works on its own, and uses [gstack](https://github.com/garrytan/gstack) by Garry Tan when it is installed
(recommended).

## The rules they keep

- **Click tests never touch production.** They run on a local copy.
- **No backup, no deploy.** The backup is restored and row counts compared first; a failed check rolls back.
- **No spending.** Free tiers only; anything that costs money goes on your list.
- **Outside systems stay in dry run** (payments, CRM sync, email, SMS) until you switch them on.
- **Secrets are never printed or committed.**

These are instructions to an AI agent, not a guarantee. Read a skill before you run it, keep your own backups, and start
on a project you can afford to break.

## License

MIT
