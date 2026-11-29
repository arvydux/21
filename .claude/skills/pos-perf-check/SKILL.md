---
name: pos-perf-check
description: Measure and diagnose kasa (POS cashier) speed — SQL queries and server time per click (category, subcategory, product buttons, add to cart, cart, 5s polls), environment red flags (Sentry tracing, database cache, Boost, debug), and a before/after comparison between the version on the kasa and the new code. Use this whenever the user says the kasa/POS/касса is slow, laggy, "тормозит", "долго грузится", clicks feel delayed, after adding a category/feature to the cashier screen, before deploying/updating the kasa ("перед обновлением кассы"), or asks to check/compare POS performance — even if they don't say "performance".
---

# POS performance check

The kasa runs on a weak Windows PC with `php artisan serve` (single-threaded: one request at a time, no response streaming), MySQL, and Livewire. Each click is a full Livewire round-trip, so per-click cost = SQL queries + PHP render + anything doing network I/O inside the request + any other request queued in front of it. History says the worst slowdowns were **not** in the code:

- 2026-10-28: `SENTRY_TRACES_SAMPLE_RATE=1.0` made every click and every 5s poll send a Sentry transaction synchronously — the till got 2–3× slower, one request hung 30 s.
- `CACHE_STORE=database` turns every `cache()` read into a SQL query (button blades read settings on every render) — about half of a category click's queries.
- Unused `paginate()` in button `render()` and `::all()` price maps in `mount()` added queries and bloated the Livewire snapshot.

So check the environment first, then measure the code.

## Safety

Everything here is diagnosis. Don't edit `.env`, code or `baseline.json` unless the user asks, and never run migrations, seeders or writes against the real database — `measure.php` is read-only there, and anything that writes (add to cart) runs only inside `compare_commits.sh`'s throwaway SQLite copies. If you write your own probe, give it its own SQLite `.env` like that script does; overriding the DB connection in code is not enough (the telescope migration follows `DB_CONNECTION` and once hit the real MySQL).

## 1. Environment red flags

Read `.env` (locally, or ask the user for the kasa's values — the repo `.env` is not necessarily the kasa's; never commit `.env` changes, the kasa pull would conflict):

| Setting | Bad | Good | Why |
|---|---|---|---|
| `SENTRY_TRACES_SAMPLE_RATE` | > 0 | `0` | network call inside every request |
| `CACHE_STORE` | `database` | `file` | each cache read = SQL query; switching resets stored POS settings to defaults once |
| `BOOST_ENABLED` / dev packages | `true` / installed | `false` / `composer install --no-dev` | Boost injects a browser-logs script into `/kasa` that POSTs every console message to the server; on single-threaded `artisan serve` those POSTs queue in front of clicks |
| `APP_DEBUG` / `APP_ENV` | `true` / `local` | `false` / `production` | debug collectors, slower error paths |

Also: `storage/logs/laravel.log` for timeouts or repeated exceptions during the slow period, and the size of `storage/logs/browser.log` (a big one means Boost browser logging is busy).

## 2. Measure the click paths (current code)

From the repo root:

```bash
php .claude/skills/pos-perf-check/scripts/measure.php            # table
php .claude/skills/pos-perf-check/scripts/measure.php --sql      # + every SQL statement
php .claude/skills/pos-perf-check/scripts/measure.php --json     # machine-readable
```

Read-only. Prints the environment (DB, cache store, Sentry rate, OPcache, Xdebug) and per scenario: query count, median and max ms over `--runs` (default 5) after one warm-up. Scenarios: the 5s polls (`kasa-orders`, `ready-orders`), `kasa-menu`, the cart (`orders-list`), and for every category "click category" (section mount + `showProductMenu`) and "buttons" (the product button component for the first subcategory). Categories come from the `categories` table automatically; a new button component must be added to `$buttonComponents` in the script.

**Interpreting:** query count is the stable signal — ms on the Mac is far below the kasa's and swings ±20% between runs, so use it only for relative comparison. Look for: a count that grows with the number of products (N+1 — inspect with `--sql`, fix with eager loading or one `whereIn`), repeated identical statements (cache reads on the database store, settings read per button), and polls doing more than 1–2 queries (they run every 5 s on every open screen, kitchen included). Comparing a new category with a similar old one (Alkoholis vs Gėrimai) is a quick way to tell "the new code is heavy" from "everything is slow".

## 3. Before/after comparison

To answer "did it get slower?" or "is it safe to update the kasa?", compare the code that's **on the kasa** with the new code — not with a saved file:

```bash
bash .claude/skills/pos-perf-check/scripts/compare_commits.sh <kasa-commit> [new-ref] [--runs=5]
```

- `<kasa-commit>`: ask the user to run `git log -1 --oneline` on the kasa. If they can't, use the last commit known to be fast (e.g. `fa72e58`, 2026-10-28, after the Sentry fix) and say which one you used.
- `new-ref` defaults to the current working tree including uncommitted changes.
- Each version is `git archive`d into `$TMPDIR/pos-perf-compare`, gets its own SQLite `.env` (database cache, Sentry off), `migrate:fresh --seed`, and is measured with `--write`, which adds "add to cart" scenarios. Prints old → new queries and ms per scenario and "Query count grew in: …".
- Also run `git diff --stat <kasa-commit>..HEAD -- app resources/views database composer.lock package.json` and say what changed in the kasa code, whether there are migrations to run, and whether `composer install` / `npm run build` are needed.

`baseline.json` in this folder is only a quick reference of the code at the time it was saved; a match against it says nothing about the version on the kasa.

## 4. Real latency (optional)

Server-side numbers miss network, request queueing and browser render. Herd does not serve this project, so for a local page-load timing start a throwaway server and stop it after:

```bash
php artisan serve --port=8099 >/dev/null 2>&1 & SERVER=$!; sleep 2
curl -o /dev/null -s -w 'ttfb %{time_starttransfer}s  total %{time_total}s\n' http://127.0.0.1:8099/kasa
kill $SERVER
```

On the kasa itself, ask the user to open DevTools → Network while clicking: a slow `/livewire/update` = server cost; fast requests but a sticky button = browser/render cost (e.g. `backdrop-blur` on many cards on a weak GPU). Task Manager: high `php` CPU = code/render, low CPU but slow = waiting on I/O (Sentry, DB, printer sockets).

## 5. Fixing

- Write a Pest test that pins the query count of the path you optimise (see `tests/Feature/ButtonSettingsTest.php` for the style), so the regression can't return silently.
- Cheap wins seen before: `#[Renderless]` on `addProduct` in button components whose cart highlight is Alpine-driven (no re-render of all cards per tap); one `Cache::many()` instead of several `cache()` calls; no unused queries in `render()`.
- Touching `addOrder` / price maps is the money path — change carefully and run the cart/receipt tests.
- Environment changes on the kasa are the user's to make; give exact `.env` lines and the follow-up (`php artisan config:clear`, restart `start-kasa.bat`).

## Report format

Answer in the user's language:

1. Verdict in one line (e.g. "код не стал медленнее, можно обновлять" / "причина — окружение, не код")
2. Environment flags (only the problematic ones, with the fix)
3. Table: scenario · queries · median ms · Δ (vs kasa commit when compared)
4. Top 1–3 causes, each with evidence (the SQL or setting) and a concrete fix
5. For a deploy check: what changed in kasa code, migrations, deploy steps
6. What wasn't measured, and what you changed (if anything)
