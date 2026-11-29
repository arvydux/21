#!/usr/bin/env bash
# Compares kasa click cost (SQL queries + ms) between two versions of the code.
#
# Usage (from the repo root):
#   bash .claude/skills/pos-perf-check/scripts/compare_commits.sh <old-ref> [new-ref] [--runs=5]
#     old-ref — what the kasa runs now (ask the user for `git log -1 --oneline` on the kasa),
#               or the last known-fast commit
#     new-ref — default: the current working tree, uncommitted changes included
#
# Each version is extracted with `git archive` into $WORKDIR (default $TMPDIR/pos-perf-compare),
# gets its own .env pointing at its own SQLite file, is migrated + seeded there, and measured
# with measure.php. The real database, .env and working tree are never touched.
set -euo pipefail

old="${1:?old ref, e.g. fa72e58}"
new="${2:-}"
runs=5
for arg in "$@"; do [[ "$arg" == --runs=* ]] && runs="${arg#--runs=}"; done
[[ "$new" == --* ]] && new=""

root="$(git rev-parse --show-toplevel)"
skill="$(cd "$(dirname "$0")/.." && pwd)"
work="${WORKDIR:-${TMPDIR:-/tmp}/pos-perf-compare}"
mkdir -p "$work"

if [[ -z "$new" ]]; then
  new="$(git -C "$root" stash create || true)"
  new="${new:-HEAD}"
  new_label="working-tree"
else
  new_label="$new"
fi

prepare() { # ref dir
  local ref="$1" dir="$2"
  mkdir -p "$dir"
  git -C "$root" archive "$ref" | tar -x -C "$dir"

  if cmp -s "$root/composer.lock" "$dir/composer.lock"; then
    [[ -e "$dir/vendor" ]] || ln -s "$root/vendor" "$dir/vendor"
  else
    echo "composer.lock differs for $ref — installing its own vendor/" >&2
    (cd "$dir" && composer install --no-interaction --quiet --ignore-platform-req=php)
  fi

  cp "$dir/.env.example" "$dir/.env"
  : > "$dir/database/perf.sqlite"
  {
    echo "APP_ENV=local"
    echo "APP_KEY=base64:$(head -c 32 /dev/urandom | base64)"
    echo "DB_CONNECTION=sqlite"
    echo "DB_DATABASE=$dir/database/perf.sqlite"
    echo "CACHE_STORE=database"
    echo "QUEUE_CONNECTION=sync"
    echo "SENTRY_LARAVEL_DSN="
    echo "SENTRY_TRACES_SAMPLE_RATE=0"
    echo "BOOST_ENABLED=false"
    echo "TELESCOPE_ENABLED=false"
  } >> "$dir/.env"

  local conn
  conn="$(cd "$dir" && php artisan tinker --execute='echo config("database.default")."|".config("database.connections.sqlite.database");' 2>/dev/null | tail -1)"
  if [[ "$conn" != "sqlite|$dir/database/perf.sqlite" ]]; then
    echo "Refusing to migrate: $ref copy resolves to DB '$conn'" >&2
    exit 1
  fi

  (cd "$dir" && php artisan migrate:fresh --seed --force --no-interaction >/dev/null)
}

measure() { # dir out
  (cd "$1" && php "$skill/scripts/measure.php" --json --write --runs="$runs") > "$2"
}

echo "Preparing $old …" >&2
prepare "$old" "$work/old"
echo "Preparing $new_label …" >&2
prepare "$new" "$work/new"

measure "$work/old" "$work/old.json"
measure "$work/new" "$work/new.json"

python3 - "$work/old.json" "$work/new.json" "$old" "$new_label" <<'PY'
import json, sys
old = {r["scenario"]: r for r in json.load(open(sys.argv[1]))["results"]}
new = json.load(open(sys.argv[2]))["results"]
print(f"\n{sys.argv[3]} → {sys.argv[4]}  (SQLite, CACHE_STORE=database, Sentry off)\n")
print(f"{'Scenario':46} {'Queries':>13} {'Median ms':>17}")
print("-" * 80)
worse = []
seen = set()
for r in new:
    s = r["scenario"]; seen.add(s); o = old.get(s)
    if "error" in r:
        print(f"{s:46} ERROR: {r['error']}"); continue
    if not o or "error" in o:
        print(f"{s:46} {'new':>6} → {r['queries']:>4} {'':>8}{r['median_ms']:>8.1f}"); continue
    d = r["queries"] - o["queries"]
    mark = f" +{d}" if d > 0 else (f" {d}" if d < 0 else "")
    if d > 0: worse.append(s)
    print(f"{s:46} {o['queries']:>6} → {r['queries']:>4}{mark:4} {o['median_ms']:>7.1f} → {r['median_ms']:>6.1f}")
for s in old:
    if s not in seen: print(f"{s:46} (gone in new version)")
print("\nQuery count grew in: " + (", ".join(worse) if worse else "none"))
PY
