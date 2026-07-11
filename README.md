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

To avoid peak pricing, the pipeline hard-blocks DeepSeek requests during **01:00–04:00 UTC** and **06:00–10:00 UTC**. Schedule the job in an off-peak window such as `05:00 UTC`; even if cron is misconfigured, the request guard prevents API usage during those peak intervals.

## Production

```bash
npm run typecheck
npm run build
```

Replace internal `/shop` links with production checkout URLs before launch. Keep the Sanity write token server-only.
