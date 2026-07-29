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
npm run build
npm start
```

## Cloudflare deploy

```bash
npm run deploy
```

Cloudflare Workers Builds settings:

- **Build command:** `npx opennextjs-cloudflare build`
- **Deploy command:** `npx wrangler deploy`
