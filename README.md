# The If Machine — link page

Official link page for **The If Machine** (what-if science, EN).

Created via Grok Bot/Cursor. Public repository `manofox/gbc_ifmachine-links`, static files only — separate from any private project.

Nothing in this folder collects data, uses tracking cookies, forms, a store or third-party scripts.

Page: https://manofox.github.io/gbc_ifmachine-links/

Languages: EN (default) and ES. The selector follows the browser language, falling back to English. Force with `?lang=es`.

## Links

| Network | URL | @ |
|---|---|---|
| YouTube | https://www.youtube.com/@the.ifmachine (channel UCvSL-1GD1909WNsujlx7W1Q) | @the.ifmachine |
| TikTok | https://www.tiktok.com/@theif.machine | @theif.machine |
| Instagram | https://www.instagram.com/the.ifmachine | @the.ifmachine |

## How to edit the links

Everything lives in **`links.js`**, at the root. Paste the full URL in `channel.links` and the @ in `channel.handles`. If a URL is left empty (`""`), the button is simply not shown. No build step.

## GitHub Pages

Settings → Pages → Deploy from a branch → **main**, folder **/ (root)**. The `.nojekyll` file keeps Jekyll from touching the files.

## Local preview

```bash
python3 -m http.server 8080
```

Open http://127.0.0.1:8080/
