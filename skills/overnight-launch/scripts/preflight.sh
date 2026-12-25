#!/usr/bin/env bash
# Read-only check of tools and logins. Never prints tokens or secrets.
ok(){ printf '  OK      %s\n' "$1"; }; miss(){ printf '  MISSING %s  -> %s\n' "$1" "$2"; }
echo "== Tools"
for t in node npm npx python3 git gh vercel supabase docker psql pg_dump; do
  if command -v "$t" >/dev/null 2>&1; then ok "$t ($("$t" --version 2>/dev/null | head -1))"; else
    case $t in gh) h="brew install gh";; vercel) h="npm i -g vercel";; supabase) h="brew install supabase/tap/supabase";;
      psql|pg_dump) h="brew install libpq && brew link --force libpq";; docker) h="optional: Docker Desktop (or use a local Postgres)";;
      *) h="brew install $t";; esac; miss "$t" "$h"; fi
done
if npx --no-install playwright --version >/dev/null 2>&1; then ok "playwright"; else miss playwright "npm i -D @playwright/test && npx playwright install chromium"; fi
echo "== Logins (status only)"
command -v gh >/dev/null && { gh auth status >/dev/null 2>&1 && ok "GitHub logged in" || miss "GitHub login" "gh auth login --web"; }
command -v vercel >/dev/null && { u=$(vercel whoami 2>/dev/null | tail -1); [ -n "$u" ] && ok "Vercel logged in as $u" || miss "Vercel login" "vercel login"; }
command -v supabase >/dev/null && { supabase projects list >/dev/null 2>&1 && ok "Supabase logged in" || miss "Supabase login" "supabase login"; }
echo "== Machine"
df -h . | awk 'NR==2{print "  Disk free here: "$4}'
pmset -g batt 2>/dev/null | grep -q "AC Power" && ok "On charger" || echo "  WARN    not on charger"
pgrep -x caffeinate >/dev/null && ok "caffeinate running" || echo "  WARN    run: caffeinate -dims  (keeps the Mac awake)"
date '+  Local time: %Y-%m-%d %H:%M %Z'
