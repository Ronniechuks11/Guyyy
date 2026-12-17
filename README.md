# CheapBacklinks — Premium Marketplace Redesign

Professional SEO publishing marketplace with 73,427 real website listings served 50 rows at a time from SQLite.

## Requirements
- Node.js 22.5 or newer (uses built-in `node:sqlite`; zero npm dependencies for the core server)
- For local: any host that can run a long-running Node process
- For demo: Vercel (serverless API handlers provided)

## Run locally
```bash
npm start
# or
PORT=3000 node --no-warnings --experimental-sqlite server.js
```
Open http://localhost:3000

To rebuild the database from CSV:
```bash
npm run import
```

## Project structure
- `server.js` — local Node HTTP server (API + static + blog SSR)
- `api/` — Vercel serverless handlers (`meta.js`, `sites.js`, `_db.js`)
- `public/` — frontend (index.html, css, js, assets)
- `data/` — private: `sites.db`, `cheapbacklinks-sites.csv`, `blog.json` (never exposed publicly)
- `vercel.json` — deployment routes for Vercel

## API (preserved contracts)
- `GET /api/meta` → `{ total, per, niches }`
- `GET /api/sites?q=&niche=&type=general|grey&da=&max=&sort=da|dr|traffic|price_asc|price_desc|az&page=`  
  → `{ total, page, pages, per, rows }` (max 50 rows)

## Design system
- Midnight navy `#101B32`, Deep navy `#172944`, Teal `#12877F`, Accent gold `#C4A46A`
- Soft background `#F5F7FA`, Border `#E4E9EF`, Muted slate `#748094`
- Typography: Fraunces (display) + Outfit (body)

## Key features preserved
- Full marketplace with search, niche, post-type, DA, price filters and sorting
- Server-side pagination (50/page)
- Grey Niche Post correctly labelled (never as “Casino”)
- Blank prices shown as “—”
- Cart with localStorage persistence, WhatsApp / Email / Copy order
- Floating WhatsApp button, LinkedIn & Email contact buttons
- 46 blog articles (server-rendered at original-style URLs)
- SEO metadata (count corrected from 113,462 → 73,427)
- GA4 ID G-10ZYW46MCY

## Vercel deployment
1. Connect the repository (or deploy the `cheapbacklinks` folder) to Vercel
2. Set Node.js version to 22.x in project settings
3. Ensure `data/sites.db` is included in the deployment (large file ~12 MB)
4. The `vercel.json` routes `/api/*` to serverless functions and static files from `public/`
5. Note: SQLite on Vercel serverless works for read-only access when the DB file is bundled. Cold starts may be slower on first request. For production scale, consider a remote SQLite-compatible service or Turso/libSQL if needed.

## Missing / unresolved source assets
- Only 46 blog articles are supplied (original live site referenced 90+)
- Original `sitemap.xml` and `robots.txt` were not included in the ZIP
- Do not invent replacement articles or sitemaps

## Contact destinations (unchanged)
- WhatsApp: https://wa.me/923085588363
- LinkedIn: https://www.linkedin.com/in/muhammad-ahmed-b58a83409/
- Email: officialgphub@gmail.com
