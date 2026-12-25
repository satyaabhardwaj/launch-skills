#!/usr/bin/env bash
# Is the deploy window open? Usage: in-window.sh 02:00 06:30 [Asia/Kolkata]
s="${1:-02:00}"; e="${2:-06:30}"; tz="${3:-Asia/Kolkata}"
now=$(TZ="$tz" date +%H%M); s=${s/:/}; e=${e/:/}
if [ "$s" -le "$e" ]; then [ "$now" -ge "$s" ] && [ "$now" -lt "$e" ] && in=1; else { [ "$now" -ge "$s" ] || [ "$now" -lt "$e" ]; } && in=1; fi
if [ -n "${in:-}" ]; then echo "OPEN (now $now $tz)"; else echo "CLOSED (now $now $tz, window $1-$2)"; exit 1; fi
