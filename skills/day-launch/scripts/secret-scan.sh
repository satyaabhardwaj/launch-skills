#!/usr/bin/env bash
# Uses perl (always on macOS) so the PCRE pattern works whatever grep is installed.
# Scan staged + tracked files (and optionally history with --history) for likely secrets. Prints file:line and the rule, never the value.
pat='(sk-[A-Za-z0-9_-]{20,}|sk_live_[A-Za-z0-9]{10,}|rk_live_|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{30,}|github_pat_|xox[baprs]-|eyJhbGciOi[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY|postgres(ql)?://[^:/ ]+:[^@ ]{6,}@(?!127\.0\.0\.1|localhost)|sb_secret_[A-Za-z0-9_-]{20,}|re_[A-Za-z0-9]{20,}|1000\.[a-f0-9]{32}\.[a-f0-9]{32})'
hits=0; tmp=$(mktemp)
while IFS= read -r f; do
  [ -f "$f" ] || continue
  case "$f" in */secret-scan.sh|secret-scan.sh) continue;; *.lock|package-lock.json|*.min.js|*.png|*.jpg|*.pdf|*.woff*) continue;; esac
  PAT="$pat" perl -ne 'print "SECRET? $ARGV:$.\n" if /$ENV{PAT}/' "$f" 2>/dev/null
done < <( { git ls-files; git diff --cached --name-only; git ls-files --others --exclude-standard; } | sort -u ) > "$tmp"
hits=$(wc -l < "$tmp" | tr -d ' '); cat "$tmp"; rm -f "$tmp"
for f in $(git ls-files | grep -E '(^|/)\.env($|\.)' | grep -vE '\.example$'); do echo "TRACKED ENV FILE: $f"; hits=$((hits+1)); done
if [ "${1:-}" = "--history" ]; then
  n=$(git log -p --all 2>/dev/null | PAT="$pat" perl -ne '$c++ if /$ENV{PAT}/; END{print $c+0}'); [ "$n" -gt 0 ] && { echo "HISTORY: $n suspicious lines (inspect with git log -p -G)"; hits=$((hits+n)); }
fi
if [ "$hits" -gt 0 ]; then echo "FAIL: $hits possible secret(s). Do not commit."; exit 1; fi
echo "OK: no secrets found"
