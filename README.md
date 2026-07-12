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

### Automatic production deployment

`.github/workflows/deploy-production.yml` validates and deploys every push to `main`. It can also be started from **GitHub → Actions → Deploy production → Run workflow**. The workflow type-checks and builds first, synchronizes the repository to Hostinger without overwriting `.env` files, installs dependencies, builds on the production server, restarts the Node.js application, and verifies that `https://defiwood.io` returns HTTP 200.

Create a GitHub environment named `production`, then add these **Actions secrets** in **GitHub → Settings → Secrets and variables → Actions**:

| Secret | Value |
| --- | --- |
| `HOSTINGER_SSH_HOST` | Hostinger SSH hostname or server IP |
| `HOSTINGER_SSH_PORT` | SSH port shown in hPanel |
| `HOSTINGER_SSH_USER` | Hostinger SSH username |
| `HOSTINGER_SSH_PRIVATE_KEY` | Private key whose public key is authorized in Hostinger |
| `HOSTINGER_SSH_KNOWN_HOSTS` | Pinned host-key line from `ssh-keyscan -p PORT HOST` after verifying its fingerprint in hPanel |
| `HOSTINGER_APP_PATH` | Absolute Node.js application root below `/home`, containing `package.json` |
| `HOSTINGER_RESTART_COMMAND` | The restart command supported by the account, such as `pm2 restart awareness-be` |

Generate a dedicated deployment key locally with `ssh-keygen -t ed25519 -C "defiwood-github-deploy"`, authorize only its `.pub` key in hPanel, and put the private key in the GitHub secret. Do not reuse a personal SSH key. If Hostinger manages process restarts only through hPanel and exposes no restart command, use its deployment webhook as `HOSTINGER_RESTART_COMMAND` (for example, a private `curl --fail --request POST ...` command) or ask Hostinger support for the account's Node.js restart CLI.

The workflow cannot repair domain routing. Before the first automatic deployment, attach `defiwood.io` and `www.defiwood.io` to the Node.js application in hPanel and purge the Hostinger CDN once. A response containing `server: hcdn` with status 403 means that mapping is still incomplete.
