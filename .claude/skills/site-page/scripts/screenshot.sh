#!/usr/bin/env bash
# Screenshots a site page at desktop (1440px) and phone (390px) width with headless Chrome.
#
# Usage: bash screenshot.sh <page> [out-dir]
#   page    — a folder or .html file, repo-relative ("kontaktai", "apie-mus/index.html")
#             or absolute (any path inside the repo, e.g. a sandbox copy under .claude/…)
#   out-dir — where PNGs go (default: $TMPDIR/site-page-shots)
#
# The repo root is served on localhost so absolute links (/favicon.ico, /kontaktai/logo.png)
# resolve like on GitHub Pages. Headless Chrome won't make a window narrower than ~500px,
# so the phone shot loads the page in a 390px-wide iframe inside a wrapper page.
set -euo pipefail

page="${1:?page, e.g. kontaktai}"
out="${2:-${TMPDIR:-/tmp}/site-page-shots}"
root="$(git rev-parse --show-toplevel)"
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
port="${PORT:-8765}"

if [[ "$page" = /* ]]; then
  abs="$(cd "$(dirname "$page")" && pwd)/$(basename "$page")"
  [[ "$abs" == "$root"/* ]] || { echo "Page must be inside the repo ($root)" >&2; exit 1; }
  page="${abs#"$root"/}"
fi
page="${page%/}"
if [[ "$page" != *.html ]]; then
  [[ -f "$root/$page/index.html" ]] || { echo "No $page/index.html" >&2; exit 1; }
  page="$page/"
fi

mkdir -p "$out"
out="$(cd "$out" && pwd)"
name="$(basename "${page%/}" .html)"
[[ "$name" == "index" ]] && name="$(basename "$(dirname "$page")")"
url="http://localhost:$port/$page"

python3 -m http.server "$port" --bind 127.0.0.1 --directory "$root" >/dev/null 2>&1 &
server=$!
trap 'kill $server 2>/dev/null' EXIT
for _ in $(seq 20); do curl -s -o /dev/null "http://localhost:$port/" && break; sleep 0.2; done

shoot() { # url width height file
  "$chrome" --headless=new --disable-gpu --hide-scrollbars --virtual-time-budget=5000 \
    --window-size="$2,$3" --screenshot="$4" "$1" >/dev/null 2>&1
}

shoot "$url" 1440 2200 "$out/$name-desktop.png"

wrapper="$out/.$name-phone.html"
cat > "$wrapper" <<HTML
<!doctype html><html><body style="margin:0;background:#888">
<iframe src="$url" style="display:block;width:390px;height:2400px;border:0;background:#fff"></iframe>
</body></html>
HTML
shoot "file://$wrapper" 600 2400 "$out/$name-phone.png"
rm -f "$wrapper"

echo "$out/$name-desktop.png"
echo "$out/$name-phone.png"
