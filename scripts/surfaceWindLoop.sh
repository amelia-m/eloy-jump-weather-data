#!/usr/bin/env bash
set -u

minutes="$1"
out="$2"
end_iso="${3:-}"
every="${SAMPLE_EVERY_SECONDS:-300}"

start=$(date -u +%s)
stop=$((start + minutes * 60))
if [ -n "$end_iso" ]; then
  end=$(date -u -d "$end_iso" +%s)
  if [ "$end" -lt "$stop" ]; then stop=$end; fi
fi
anchor="${SAMPLE_ANCHOR:-$start}"

touch "$out"
grace=120
last=$(( (start - anchor) / every ))
[ "$last" -lt 0 ] && last=0
if [ $((anchor + last * every)) -ge $((start - grace)) ]; then k=$last; else k=$((last + 1)); fi
while :; do
  next=$((anchor + k * every))
  now=$(date -u +%s)
  if [ "$next" -ge "$stop" ]; then
    [ "$stop" -gt "$now" ] && sleep $((stop - now))
    break
  fi
  [ "$next" -gt "$now" ] && sleep $((next - now))
  [ "$(date -u +%s)" -ge "$stop" ] && break
  echo "== sample at $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  # shellcheck disable=SC2086
  SURFACE_WIND_SAMPLE=1 ${SAMPLE_CMD:-npx vitest run --config vitest.live.config.ts scripts/surfaceWindCompare.live.ts} 2>&1 \
    | tee sample.log | grep -a -E 'METAR|NWS gridpoint|Open-Meteo|error' || true
  grep -a '@@parity ' sample.log >> "$out" || true
  k=$((k + 1))
done
echo "slice done: $(grep -c '@@parity ' "$out") records in $out"
