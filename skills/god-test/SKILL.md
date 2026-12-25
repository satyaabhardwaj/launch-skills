---
name: god-test
description: One command for a full test pass on a running web app before you merge. Runs gstack /qa on the app, fixes what it finds, runs the project's own tests, then gstack /review on the diff. Use for god test, test everything, run it and test it.
---

# /god-test: test everything, fix it, review it

Needs [gstack](https://github.com/garrytan/gstack) by Garry Tan, installed in `~/.claude/skills/gstack`. This skill
chains its `/qa` and `/review` skills with your project's own tests.

1. Find the app's address: the argument if one was given, else the project's CLAUDE.md or README, else its dev script.
   Make sure it is running. Never start a second copy of a server that is already up.
2. Check that the address is local (`127.0.0.1` or `localhost`). Never click-test production.
3. Invoke the gstack `qa` skill on that address. Follow it fully: reproduce, fix the cause, add a regression test where
   possible, re-verify.
4. Run the project's own checks: backend tests, frontend typecheck, lint and unit tests.
5. Invoke the gstack `review` skill on the working-tree diff and apply its fixes.
6. Report what was tested, what broke, what was fixed and what is still open. Never push, deploy or write to an outside
   system without the user's explicit yes.
