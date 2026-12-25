# Phase 0: kickoff (5-10 minutes, then the owner can get on with their day)

Goal: by minute 12 you hold every answer, every login and every key you will need in this session, and the owner can go back to their own work; they will hear from you at check-ins.
Speed matters more than polish here. Do NOT research, scaffold or read the codebase deeply before asking: ask first,
work while they answer the logins.

## 0.1 Timer and mode
- `date` → write the start time in PROGRESS.md (create it from `templates/PROGRESS.md`).
- Decide NEW or EXISTING (SKILL.md section 1). EXISTING: read CLAUDE.md and `git status` only (2 minutes), enough to ask
  sensible questions.
- The run is **attended**: every gate in `deploy-gates.md` is a question to the owner at that moment (with your
  recommendation first), and `[OWNER]` items can be done together once they say yes. Write in ANSWERS.md how often
  they want check-ins (after every chunk = default / only at gates / only at the end).

## 0.2 Preflight (run while you write the questions)
`bash ~/.claude/skills/day-launch/scripts/preflight.sh` checks tools and logins read-only: node, npm, npx,
python3, git, gh, vercel, supabase, docker, psql, pg_dump, playwright. It never prints tokens. Anything missing →
install now with Homebrew or npm (free, dev-only) while the owner is answering.

## 0.3 Ask everything in ONE round (AskUserQuestion, max 4 questions per call, so at most 2-3 calls back to back)
Put the recommended option first. Every question must stand on its own. Use defaults for anything not asked.

**NEW mode, ask:**
1. *Product:* name; one-line purpose; who the users are and which roles exist (e.g. admin, staff, customer).
2. *Day-one flows:* the 3-5 things that must work on day one (offer options you inferred from the idea; the owner
   picks or types).
3. *Money:* none / shows amounts only / takes payments (which provider; in this session TEST MODE ONLY) / currency and tax.
4. *Users' country:* decides region, date format, currency, phone format, data rules (India → Mumbai bom1 +
   ap-south-1, INR, +91, DPDP Act; EU → Frankfurt, GDPR; US → iad1/us-east-1).
5. *Look:* brand colours / logo file path / "clean neutral" (default) / a site they like (for feel only).
6. *Outside systems:* email sender, CRM, WhatsApp, payments, maps, AI model. Each: read-only/test in this session (default).
7. *Domain:* free `*.vercel.app` in this session (default) or a domain they already own (DNS change = an owner task).
8. *Go live:* deploy today when the gates pass (I will ask "Deploy now?" first), or prepare only.
9. *Repo:* new private GitHub repo under their account (default) or local only.

**EXISTING mode, ask:**
1. Is the app already live? Where (Vercel/Supabase/other)? Are the CLIs on this Mac linked to production?
2. The known problem list: point at the file / prompt / audit (or "use the profile").
3. Deploy today (asked at the gate, at a quiet hour) or prepare only? Which hours are your peak (never deploy then)?
4. Uncommitted work: commit it as "WIP before day-launch run" on a new branch (default), or leave it.
5. Which outside integrations exist, and confirm they stay dry run / test mode in this session.
6. Any test accounts per role already, or create local ones (default: create on the local copy only).

**Both modes, also ask:** time budget today (1 h / 2 h / half day / full day / until done) and any hard stop time;
test depth (full 10x = default, or quick 3x with the full pass owed); may your own running servers be restarted
(default no: separate ports).

**Both modes, always confirm in one line:** "Budget in this session is ZERO, free tiers only, nothing paid. Correct?"

## 0.4 Logins (the owner does the browser part; you never type a password, token or card number)
Run only what preflight says is missing:
```
gh auth status      || gh auth login --web
vercel whoami       || vercel login
supabase projects list >/dev/null 2>&1 || supabase login
```
- NEW mode also: check free-tier room. `supabase projects list` (Supabase free = 2 active projects per org; if full,
  plan a local database instead, never pause or delete one). `vercel project ls` (note existing names to avoid clashes).
- API keys the product needs (OpenAI/Anthropic, Resend, Stripe TEST, Maps…): ask the owner to paste them into
  `.env.local` themselves (open it for them with the editor tool), or into the provider's dashboard. Never ask them to
  paste a secret into chat. If they do anyway: do not repeat it, write it to `.env.local`, tell them to rotate it later
  (REPORT.md).
- No keep-awake needed. Long test suites run in the background so the owner can keep using the machine.

## 0.5 Close the kickoff
- Write ANSWERS.md (`templates/ANSWERS.md`): every answer, every default, the time zone, the time budget, check-in rhythm, test depth, peak hours, mode.
- Write the first DECISIONS.md lines: zero budget; outside systems dry; deploy yes/no; branch name.
- Show the chunk plan in the task list and say: **"I have what I need. I'll check in after each chunk; type pause,
  stop, skip X, focus on X or deploy now at any time."**
- From this point, questions only at check-ins and gates (one batch at a time), plus URGENT at once.
