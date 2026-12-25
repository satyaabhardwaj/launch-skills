# Ready-to-paste prompts for the overnight-launch skill

Open a NEW Claude Code session in the right folder, set permissions to bypass, run `caffeinate -dims` in a terminal,
put the Mac on charge, paste ONE of these, answer the questions for ~10 minutes, then sleep.

---

## 1. A new product from an idea (empty folder)

```
/overnight-launch NEW

THE IDEA: <what it is, who uses it, the most important thing it must do>

Run the whole overnight-launch skill: ask me every question you need now, in one round, and get me logged in to
GitHub, Vercel and Supabase while I am here. Then, with no more questions: research every competing product on the
public web (small to enterprise, open source included), choose the best-suited stack by evidence, write the project
memory, build the MVP, create the Supabase database and the Vercel site on FREE tiers only, click every clickable,
run every workflow and every upload at least 10 times as every role on a local copy, do the full security review,
clean up and optimise, then deploy through the gates and give me the live link in MORNING.md. Zero spend. The CLIs
are sacred. Ask me again only if it is URGENT as the skill defines it.
```

## 2. Any app that is already live (its folder)

```
/overnight-launch EXISTING

The app in this folder is already live on <Vercel + Supabase / where>, and the CLIs on this Mac are linked to
production: treat them as sacred. Known problems: <file, audit, or list>. Run the whole overnight-launch skill in
EXISTING mode: kickoff questions now (one round), then unattended: production snapshot, fix every known problem with
a regression test, full site test on a LOCAL copy (every click, workflow and upload ≥ 10 times, every role, two clean
passes), security review, cleanup, and deploy only between 02:00 and 06:30 through every gate with a verified backup
and automatic rollback. Outside integrations stay dry run. Zero spend. MORNING.md last.
```

## 3. An existing app with a profile, overnight (unattended)

```
/overnight-launch EXISTING profile=docs/overnight-profile.md unattended

Run the profile in full: production snapshot, every task group, the full site test, cleanup, deploy prep, then the
gated deploy inside the window, then MORNING.md. The profile's decisions are made; do not ask. Outside systems stay
dry run / test mode. [OWNER] items go to "Your checklist" only. I will not answer questions unless it is URGENT.
```

## 4. Go-live with you present (attended, stops at every gate)

```
/overnight-launch EXISTING profile=docs/overnight-profile.md attended

Take this app live following the profile in ATTENDED mode: every [GATE] is a question to me, [OWNER] items are done
together after my yes, [WEEK 1] items may follow launch. Proof for every claim (test, command output,
request/response) or UNVERIFIED. One commit per fix, AUDIT.md kept. Finish with the final report: GO/NO-GO, fix table
with PASS/FAIL, unverified items, live URLs, schedules in UTC and local time, where alerts go, rollback steps a
non-developer can follow. Ask me before switching any outside system to live, last.
```

To write a profile, copy `references/profiles/EXAMPLE-profile.md` to `docs/overnight-profile.md` in your project.
