#!/usr/bin/env bash
set -u

minutes="$1"
every="${KEEP_EVERY_SECONDS:-3600}"
at_minute="${KEEP_AT_MINUTE:-23}"
tmp="${RUNNER_TEMP:-/tmp}"
archive="$tmp/forecast-archive"

start=$(date -u +%s)
stop=$((start + minutes * 60))

git worktree remove --force "$archive" 2>/dev/null || true
if git ls-remote --exit-code --heads origin forecast-archive >/dev/null; then
  git fetch --quiet origin forecast-archive && git worktree add --quiet --detach "$archive" FETCH_HEAD \
    || { echo "could not check out forecast-archive"; exit 1; }
else
  git worktree add --quiet --detach "$archive" || exit 1
  git -C "$archive" checkout --quiet --orphan forecast-archive || exit 1
  git -C "$archive" rm -rf --quiet . || true
fi
git -C "$archive" config user.name "forecast-keep workflow"
git -C "$archive" config user.email "actions@users.noreply.github.com"

next_mark() {
  local now=$1
  if [ "$every" -eq 3600 ]; then
    local m=$(( (now / 3600) * 3600 + at_minute * 60 ))
    [ "$m" -le "$now" ] && m=$((m + 3600))
    echo "$m"
  else
    echo $(( (now / every + 1) * every ))
  fi
}

keep_one() {
  local stamp=$1 w=$archive
  if git -C "$w" fetch --quiet origin forecast-archive; then
    git -C "$w" reset --quiet --hard FETCH_HEAD || return 1
  fi
  mkdir -p "$w/data/$(dirname "$stamp")" || return 1
  cp "$tmp/snapshot.json.gz" "$w/data/$stamp.json.gz" || return 1
  git -C "$w" add "data/$stamp.json.gz" || return 1
  if [ ! -f "$w/README.md" ]; then
    cat > "$w/README.md" <<'README' || return 1

One gzipped JSON file an hour (`collect/forecastKeep.mjs` on `main`): the
NWS gridpoint fields the dashboard reads and Open-Meteo's 10-day outlook
for the drop zone, each as served, unchanged. The NWS fields are NOAA's.

Weather data by [Open-Meteo.com](https://open-meteo.com/), under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
README
    git -C "$w" add README.md || return 1
  fi
  git -C "$w" commit --quiet -m "Keep forecasts ($stamp)" || return 1
  git -C "$w" push --quiet origin HEAD:forecast-archive && return 0
  git -C "$w" pull --quiet --rebase origin forecast-archive || return 1
  git -C "$w" push --quiet origin HEAD:forecast-archive
}

name_format='%Y/%m/%d/%H%MZ'
[ "$every" -lt 60 ] && name_format='%Y/%m/%d/%H%M%SZ'

kept=0
lost=0
while :; do
  now=$(date -u +%s)
  mark=$(next_mark "$now")
  [ $((mark + 60)) -gt "$stop" ] && break
  sleep $((mark - now))

  stamp=$(date -u +"$name_format")
  echo "== keep at $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  # shellcheck disable=SC2086
  if ! ${FORECAST_KEEP_CMD:-npx tsx scripts/forecastKeep.ts} "$tmp/snapshot.json.gz"; then
    echo "both sources failed; nothing committed for $stamp"
    lost=$((lost + 1))
    continue
  fi
  if keep_one "$stamp"; then
    kept=$((kept + 1))
  else
    echo "commit or push failed for $stamp"
    lost=$((lost + 1))
  fi
done
echo "loop done: $kept snapshot(s) kept, $lost not"
[ "$lost" -eq 0 ]
