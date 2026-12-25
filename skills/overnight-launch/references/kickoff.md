# Phase 0: kickoff (the only 10-12 minutes the owner is awake)

Goal: by minute 12 you hold every answer, every login and every key you will need tonight, and the owner can sleep.
Speed matters more than polish here. Do NOT research, scaffold or read the codebase deeply before asking: ask first,
work while they answer the logins.

## 0.1 Timer and mode
- `date` → write the start time in PROGRESS.md (create it from `templates/PROGRESS.md`).
- Decide NEW or EXISTING (SKILL.md section 1). EXISTING: read CLAUDE.md and `git status` only (2 minutes), enough to ask
  sensible questions.
- Decide **unattended** (default: the owner says overnight / sleeping / no questions) or **attended** (the owner says
  they will stay, or "stop at the gates for my decision"). Attended mode turns every gate in `deploy-gates.md` and
  every "write it in MORNING.md" item into a question at that moment instead. Write the choice in ANSWERS.md.

## 0.2 Preflight (run while you write the questions)
`bash ~/.claude/skills/overnight-launch/scripts/preflight.sh` checks tools and logins read-only: node, npm, npx,
python3, git, gh, vercel, supabase, docker, psql, pg_dump, playwright. It never prints tokens. Anything missing →
install now with Homebrew or npm (free, dev-only) while the owner is answering.

## 0.3 Ask everything in ONE round (AskUserQuestion, max 4 questions per call, so at most 2-3 calls back to back)
Put the recommended option first. Every question must stand on its own. Use defaults for anything not asked.

**NEW mode, ask:**
1. *Product:* name; one-line purpose; who the users are and which roles exist (e.g. admin, staff, customer).
2. *Day-one flows:* the 3-5 things that must work on day one (offer options you inferred from the idea; the owner
   picks or types).
3. *Money:* none / shows amounts only / takes payments (which provider; tonight TEST MODE ONLY) / currency and tax.
4. *Users' country:* decides region, date format, currency, phone format, data rules (India → Mumbai bom1 +
   ap-south-1, INR, +91, DPDP Act; EU → Frankfurt, GDPR; US → iad1/us-east-1).
5. *Look:* brand colours / logo file path / "clean neutral" (default) / a site they like (for feel only).
6. *Outside systems:* email sender, CRM, WhatsApp, payments, maps, AI model. Each: read-only/test tonight (default).
7. *Domain:* free `*.vercel.app` tonight (default) or a domain they already own (DNS change = morning task).
8. *Go live:* "May I deploy to production by morning without asking?" (default yes, through the gates).
9. *Repo:* new private GitHub repo under their account (default) or local only.

**EXISTING mode, ask:**
1. Is the app already live? Where (Vercel/Supabase/other)? Are the CLIs on this Mac linked to production?
2. The known problem list: point at the file / prompt / audit (or "use the profile").
3. Deploy tonight inside the window, or prepare only?
4. Uncommitted work: commit it as "WIP before overnight run" on a new branch (default), or leave it.
5. Which outside integrations exist, and confirm they stay dry run / test mode tonight.
6. Any test accounts per role already, or create local ones (default: create on the local copy only).

**Both modes, always confirm in one line:** "Budget tonight is ZERO, free tiers only, nothing paid. Correct?"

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
  (MORNING.md).
- Ask them to keep the Mac awake: `caffeinate -dims` in a terminal tab (or `mcp__ccd_host__request_keep_awake` if
  available), on charger, lid open or external display.

## 0.5 Close the kickoff
- Write ANSWERS.md (`templates/ANSWERS.md`): every answer, every default, the time zone, the deploy window, mode.
- Write the first DECISIONS.md lines: zero budget; outside systems dry; deploy yes/no; branch name.
- Say exactly: **"I have everything. You can go to sleep now. I'll write MORNING.md with the link and results."**
- From this point, rule 8 applies: no questions except URGENT.
