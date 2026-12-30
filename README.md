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

Local dev serves at [http://localhost:3501](http://localhost:3501). Run the ops API from `seminarroom-app` on port 4000 so `/careers` can load opportunities.

## Environment

Copy `.env.example` to `.env.local` when ready:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_APP_URL` (seminarroom-app / ops link)
- `API_INTERNAL_ORIGIN` (Nest API for `/careers` opportunities and the `/contact` enquiry form; default `http://127.0.0.1:4000`). On Hostinger, set it to the ops app's public address, `https://app.seminarroom.in`.
- `ENQUIRY_WEBHOOK_URL` (optional; also sends a copy of each saved enquiry to this address)

Open trainer engagements sync from the ops API (`GET /api/v1/public/opportunities`). A listing appears once staff publish it from the engagement’s Trainer scouting stage, and stays until the engagement ends or staff close applications. Applications post through this site’s `/api/opportunities/:id/apply` route into the same API.

The `/contact` form saves to the ops API (`POST /api/v1/public/inquiries`), and staff see it on the app’s Enquiries screen. If the API cannot be reached, the visitor is told the enquiry was not sent.

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint

<<<<<<< Updated upstream
## Checks on every push

GitHub Actions (`.github/workflows/ci.yml`) runs lint, the type check and build, then opens every page in the sitemap. Results are in the repository’s **Actions** tab.
=======
## Testing

Finished website work gets a Development ID from the `seminarroom-app` registry (for example `Website - Careers - 001`). Give that ID to the testing agent. Career and opportunity flows are covered by the live feature spec in `seminarroom-app`.
>>>>>>> Stashed changes

## Notes

- Public brand name is **Seminarroom** only (no Quantaskills UI).
- Legacy `/quantaskills/*` URLs 301 to `/programs/ai-training-for-placements`.
- Contact phone/email/address and LinkedIn remain placeholders until client finals.
