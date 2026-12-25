---
name: god-test
description: One command for a full test pass on any software before you merge or ship, whether it is a website, web app, API, command-line tool, library, mobile or desktop app. Runs the software, tries to break it, fixes what it finds with a regression test, runs the project's own tests, then reviews the diff. Uses gstack /qa and /review when installed. Use for god test, test everything, run it and test it.
---

# /god-test: test everything, fix it, review it

Works in any project. An argument may name a folder, an address or a feature to focus on.

## 1. Learn the project
- Read CLAUDE.md or AGENTS.md, the README and the build files (package.json, pyproject.toml, go.mod, Cargo.toml, Makefile
  and so on). Find what kind of software it is, how it starts, where it runs and how it is tested.
- Note the uncommitted changes already there. They are the user's: never discard them.
- Ask only if you cannot work out how to run it.

## 2. Run it safely
- Use the copy that is already running, if there is one. Never start a second.
- Test a local or test copy only, never production, and with test data. If the only copy is live, look but do not write.
- Keep payments, email, SMS and other outside services in test mode or off.

## 3. Try to break it
For websites, APIs and command-line tools, use the gstack `qa` skill if it is installed. Otherwise, and for every other
kind, do it by hand:

| Kind | What to test |
|---|---|
| Website or web app | Every page and main workflow as each kind of user, on desktop and phone widths; forms with empty, wrong and very long input; double clicks; console errors and failed requests |
| API | Every route: valid, missing and wrong input, no sign-in, another user's data, the same request twice |
| Command-line tool | Every command and flag, bad arguments, missing files, exit codes, output through a pipe |
| Library | The public functions with normal, empty and extreme input; the README examples as written |
| Mobile or desktop app | Main workflows in a simulator or local build; offline, back, rotate or resize, close and reopen |

## 4. Fix
For each bug: reproduce it, find the cause, write a test that fails where possible, make the smallest fix, try it again.
Report anything that needs a product decision instead of guessing.

## 5. Run the project's own checks
Tests, type check, lint and build, whichever exist. Say which are missing. Never weaken or skip a test to make it pass.

## 6. Review the diff
Use the gstack `review` skill if it is installed, otherwise the built-in `code-review` skill, otherwise read the diff with
fresh eyes for bugs, security and data loss. Fix what is real, then run step 5 again.

## 7. Report
What was tested, what broke, what was fixed and how it was proved, what is still open and what could not be tested. Never
commit, push, deploy or write to an outside system without the user's explicit yes.

[gstack](https://github.com/garrytan/gstack) by Garry Tan is optional but recommended.
