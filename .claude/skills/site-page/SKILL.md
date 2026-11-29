---
name: site-page
description: Build or change a page or section of the public restaurant site prusakovuuzeiga.lt (Prusakovų užeiga) in its own green-and-cream style — new pages like /apie-mus/, /pietus/, /renginiai/, new sections, cards, buttons, banners, nav/footer changes, or a test copy on demo.prusakovuuzeiga.lt. Use this whenever the user asks to add, redesign, restyle or fix anything on the website, the menu site, the homepage, the contacts page, or the demo site (сайт, страница, раздел, блок, кнопка, баннер, puslapis), even if they only send a mockup or screenshot. Not for the kasa/kitchen Laravel screens.
---

# Site page (prusakovuuzeiga.lt)

The public site is plain static HTML in the **repo root**, served by GitHub Pages: pushing `main` publishes it immediately. Each page is a folder with its own `index.html`, inline `<style>` and inline `<script>`, plus its images next to it (`kontaktai/index.html`, `kontaktai/sale-900.jpg`). No build step, no framework, no Tailwind — the Laravel/Tailwind rules in CLAUDE.md don't apply here.

## 0. Which site?

| Target | Where | Publish |
|---|---|---|
| Live site | repo root (`index.html`, `meniu/`, `kontaktai/`, new `<slug>/`) | commit + push `main` — **only when the user says so** |
| Experiments on the live domain | `demo/`, `demo2/` | same as above |
| demo.prusakovuuzeiga.lt (ChatGPT-made new site, 4 languages, own CSS) | `cloudflare/demo/public/` (`style.css`, `translations.js`, `app.js`) | `npx -y wrangler@4 deploy` from `cloudflare/demo` |

If the request doesn't say, ask. The demo site has its own design system — follow `cloudflare/demo/public/style.css` there, not the tokens below.

## 1. Start from the reference page

`kontaktai/index.html` is the newest, cleanest live page and the source of truth for the shell. Copy its `<head>` (favicons with `?v=3`, fonts, theme-color), `:root` tokens, header, footer and mobile media queries into the new page instead of re-inventing them, then replace the hero and `<main>`. Keep the shell identical across pages so the site feels like one place.

Design system (from that page):

- **Colours** — `--cream #F6F0E2` page bg, `--card #FFFDF8`, `--green #1F3D2E` header/footer/headings, `--tint #E6EFE6` icon chips & highlights, `--red #B3141B` the single primary action, `--gold #C2A26A` thin accents (active nav underline, footer rule), `--line #E7DFCD` dashed dividers, `--muted #7A7B70`.
- **Type** — headings `Cormorant Garamond` 600 (serif, large, tight line-height); body `Inter` 300–500, 15–16px. Small uppercase labels: 11.5–13px, letter-spacing .12–.14em, green or gold.
- **Shapes** — cards: cream-white bg, `1.5px solid #D8C49B` border, radius 16px, very soft green shadow. Buttons: radius 8px; primary = red fill, secondary = green outline (`.btn.ghost`). Pills radius 999px. Thin line icons (stroke 1.8, 24px viewBox) in 36px tint squares.
- **Layout** — `.wrap` max 1120px, 24px gutter (16px under 640px). Photo hero with a dark-green gradient overlay, serif H1 + breadcrumb. Breakpoints 860px (columns stack) and 640px (header compacts).
- **Tone** — restrained, warm, home-cooking. One red action per view. No gradients on buttons, no glossy pills, no emoji, no stock "AI" decorations.

## 2. Content rules

- Language: Lithuanian (`<html lang="lt">`) unless the user asks for more; the homepage switches LT/RU/EN/PL with `<span lang="..">` — follow that pattern if a page must be multilingual.
- Facts must be real. Address, phone, hours: copy from `kontaktai/index.html` (hours there are the live ones). Don't invent stats, reviews, years, prices or dishes — ask, or mark clearly as placeholder and say so.
- Menu items and prices come from `menus/text-menu/menu_data.py`, never retyped from memory.
- Brand logos (Wolt, Bolt, Facebook, Instagram…): official assets only; ask before downloading. Never draw an imitation wordmark — that was rejected before.
- SEO per page: unique `<title>` "X — Prusakovų užeiga", meta description, `<link rel="canonical" href="https://prusakovuuzeiga.lt/<slug>/">`, schema.org JSON-LD when it fits (Restaurant, Menu, Event).
- Images: resize to ~900w and ~1600w JPG/WebP, `srcset` + `sizes`, `width`/`height`, `loading="lazy"` below the fold, preload only the hero.
- Absolute links (`/`, `/kontaktai/`) so pages work from any folder.

- Dishes: name only what's on the public menu (`menu_data.py`). Kibinai, for example, are sold at the kasa but not on the public menu — ask before featuring something that isn't there.

### CSS gotcha

`.wrap` sets `padding: 0 24px` as a shorthand. A class beats an element selector, so `main { padding-top: 40px }` on `<main class="wrap">` is silently dropped and the content touches the hero. Style such elements as `main.wrap { … }` (fixed this way on /kontaktai/ 2026-11-29).

## 3. Wire it in

A new page isn't reachable until linked. Update the header `.nav` and the footer `.foot-bot nav` **on every page that has them** (currently `kontaktai/index.html` + the new page) and set `aria-current="page"` on the page's own link. The homepage `index.html` and `/meniu/` have no nav — only a flipbook header with language switches — so a new page is not reachable from the homepage. Point that out and ask whether to add links there instead of silently redesigning the homepage header.

## 4. Look at it before reporting

Rendering is not the same as looking right. Take screenshots at desktop and phone width:

```bash
bash .claude/skills/site-page/scripts/screenshot.sh <page> [out-dir]
```

`<page>` is a folder or .html file, repo-relative (`kontaktai`) or an absolute path anywhere inside the repo (e.g. a sandbox copy). It serves the repo root on localhost:8765 so absolute links resolve, and writes `<name>-desktop.png` (1440px) and `<name>-phone.png` (390px, rendered in an iframe because headless Chrome can't make a window narrower than ~500px). One shoot → critique → fix → re-shoot round is usually enough. Open the PNGs and critique them as a designer against the reference page:

- Does it look like the same site as /kontaktai/ — same header, footer, tokens, type scale?
- Is there exactly one red primary action? Anything loud, glossy, or off-palette?
- Phone: no horizontal scroll, header not broken, text ≥ 14px, tap targets ≥ 40px.
- Real content only, no lorem / fake numbers left in.

Fix what you find, re-shoot, then show the user the screenshots.

## 5. Publish only on request

Commit locally with a plain message describing the visible change ("Add an About page with the café story and photos"). Then stop and ask «запушить / обновить сайт?» — a push to `main` goes live. After a push, Pages caches ~10 min: verify with `curl -s https://prusakovuuzeiga.lt/<slug>/ | head` and tell the user to hard-refresh (Cmd+Shift+R) if they still see the old version.
