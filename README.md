# Abha Haraj Market

SEO-friendly bilingual (Arabic default + English) Next.js website for product sourcing and sales inquiries.

## Features

- Arabic (`/ar`) as default language with RTL
- English (`/en`) with language switcher
- Contact-first CTAs: Call, WhatsApp, Email
- Product categories page
- High-intent blog + sitemap, robots.txt, Open Graph, JSON-LD
- Cloudflare Workers deploy via OpenNext

## Contact

- Phone: 0576273356
- Email: harejmarket@gmail.com
- WhatsApp: +966 57 627 3356

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/ar`.

## Build

```bash
# Cloudflare / OpenNext production bundle (safe for CI)
npm run build

# Next.js only
npm run build:next
npm start
```

`npm run build` uses a small wrapper so OpenNext does not recursively call itself
(Cloudflare runs `npm run build`, and OpenNext also runs `npm run build` for Next.js).

## Cloudflare deploy

```bash
npm run deploy
```

Cloudflare Workers Builds:

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`

Do **not** Retry an old failed build — that reuses the old commit. Trigger a
**new** deployment from latest `main` (or push a new commit). Clear build
cache if Cloudflare keeps restoring a stale output.
