# AWARENESS BE

Premium editorial wellness commerce built with Next.js App Router, TypeScript, Tailwind CSS, Sanity, and an autonomous DeepSeek trend pipeline.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Journal pages use hourly ISR.

## Content pipeline

```bash
npm run pipeline
```

The job loads private credentials from `.env` and `.env.local`, reads Google Trends and Reddit, generates structured editorial content, prevents duplicate Sanity slugs, and creates Portable Text in Sanity. Schedule it using your host's cron service. The configured `deepseek-v4-pro` model must be available to your account; otherwise use the current premium identifier shown by DeepSeek. AI health content requires human editorial review.

Every pipeline run asks DeepSeek for editorially equivalent **English and Traditional Chinese** versions in one structured response and stores both versions in the same Sanity article. The website detects Chinese browser locales (`zh-TW`, `zh-HK`, and other `zh-*` values), defaults other visitors to English, and remembers the visitor's manual `EN` / `繁中` selection in local storage. Existing English-only Sanity articles continue to render with an English fallback.

To avoid peak pricing, the pipeline hard-blocks DeepSeek requests during **01:00–04:00 UTC** and **06:00–10:00 UTC**. Schedule the job in an off-peak window such as `05:00 UTC`; even if cron is misconfigured, the request guard prevents API usage during those peak intervals.

## Production

```bash
npm run typecheck
npm run build
npm start
```

Replace internal `/shop` links with production checkout URLs before launch. Keep the Sanity write token server-only.

### Hostinger Node.js deployment

In **hPanel → Websites → Manage → Node.js**, configure:

- Node.js version: **20.x or newer**
- Application root: the directory containing `package.json`
- Startup file: `server.js`
- Build command: `npm ci && npm run build`
- Start command, when shown: `npm start`
- Environment: `NODE_ENV=production`

The server listens on Hostinger's injected `PORT` and on `0.0.0.0`. After deploying, attach both `defiwood.io` and `www.defiwood.io` to this Node.js application in hPanel, restart the application, and purge the Hostinger CDN cache. A Hostinger `hcdn` 403 means the domain is reaching Hostinger but is not routed to a running application origin; it is not a Next.js page response.

Add the values from `.env.example` in hPanel's environment-variable settings. Never upload `.env` or `.env.local` to the repository or public web root.
