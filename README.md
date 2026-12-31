# Dheera Interiors — Pune & PCMC Website

Production-ready, warm minimalist Next.js (App Router, SSG, TypeScript, Tailwind CSS) website for **Dheera Interiors Studio**, serving Pune and Pimpri-Chinchwad (PCMC), Maharashtra.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```

## Connecting Free Form Submissions (Google Sheets / Web3Forms / Formspree)

Both the **Consultation Enquiry Form** and **Pune Interior Cost Estimator** use the modular handler in `src/lib/form-handler.ts`.

Configure one of the following in `.env.local`:

- **Google Sheets (recommended, free):** follow the 2-minute setup inside `scripts/google-sheets-webhook.gs` and set `NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/<id>/exec`
- **Web3Forms:** set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=<your-key>`
- **Formspree:** set `NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/<your-form-id>`

When none are set, submissions return a clean local mock confirmation state with a reference ID so the entire flow works offline for testing.

## Updating Theme & Studio Details

- **Colors & Typography:** edit the CSS variables at the top of `src/app/globals.css`.
- **Contact Placeholders & Service Areas:** edit `src/lib/site-config.ts` or override via `.env.local` (`NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_SITE_URL`).
- **Pricing Assumptions:** edit rates and finish tier specs in `src/lib/estimator.ts`.
