#!/usr/bin/env bash
# Refuse any test target that is not local. Usage: guard-base-url.sh "$BASE_URL" [--smoke]
# --smoke also allows https preview/production URLs, for the READ-ONLY smoke suite only.
u="${1:-}"; mode="${2:-}"
if [ -z "$u" ]; then echo "REFUSE: BASE_URL is empty"; exit 1; fi
case "$u" in
  http://127.0.0.1:*|http://localhost:*|http://\[::1\]:*) echo "OK local: $u"; exit 0;;
esac
if [ "$mode" = "--smoke" ] && [[ "$u" == https://* ]]; then echo "OK (READ-ONLY SMOKE ONLY): $u"; exit 0; fi
echo "REFUSE: $u is not a local address. Writing tests never run against preview or production."; exit 1
