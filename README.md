# Seminarroom Corporate Website

Premium corporate marketing site for Seminarroom Education Private Limited.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4 design tokens
- Structured content modules in `src/content`
- Hostinger Node deployment target

## Documentation

Planning docs live in [`docs/`](./docs/) (`01`–`12`).

## Getting started

```bash
npm install
npm run dev
```

## Environment

Copy `.env.example` to `.env.local` when ready:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_APP_URL` (seminarroom-app link)
- `ENQUIRY_WEBHOOK_URL` (optional form delivery)

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint

## Notes

- Public brand name is **Seminarroom** only (no Quantaskills UI).
- Legacy `/quantaskills/*` URLs 301 to `/programs/ai-training-for-placements`.
- Contact phone/email/address and LinkedIn remain placeholders until client finals.
