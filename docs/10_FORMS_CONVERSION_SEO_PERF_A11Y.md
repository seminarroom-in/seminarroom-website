# 10 — Forms, Conversion, SEO, Performance & Accessibility

## 1. Enquiry form specification

**Location:** `/contact` (primary); optional compact CTA links with query prefill (`?type=institution`).

| Field | Required | Type | Validation | Error copy |
| --- | --- | --- | --- | --- |
| Full name | Yes | text | 2–80 chars, trim | Enter your full name |
| Email | Yes | email | RFC-like format | Enter a valid email |
| Mobile | No | tel | IN 10-digit optional +91 | Enter a valid mobile number |
| Enquiry type | Yes | select | Institution / Student / Expert / Corporate / Other | Select an enquiry type |
| Organisation | No | text | max 120 | — |
| Designation | No | text | max 80 | — |
| Interested program | No | select | IIP / CRP / AI Training / Not sure | — |
| Message | No | textarea | max 2000 | — |
| Consent | Yes | checkbox | must be true | Please agree to be contacted |

**Behaviour:** trim whitespace; disable submit while pending; success + failure messages; honeypot field; basic rate limit on server; never expose API keys in client.

**Delivery:** Server Action saves the enquiry to the ops API (`POST /api/v1/public/inquiries`), where staff handle it on the Enquiries screen, with an optional webhook copy. This site stores and logs no enquiry details. No CRM UI.

---

## 2. Conversion notes

Primary institutional CTA sitewide: **Partner With Us**.  
Secondary: **Explore Programs** / **Enquire**.  
Track via GTM events: `cta_click`, `form_submit_success`, `form_submit_error`, `phone_click` (when number live), `outbound_social`.

---

## 3. SEO plan

| Page | Intent | Title pattern | Notes |
| --- | --- | --- | --- |
| Home | Institutional partner | Industry–Academia Programs \| Seminarroom | Not guest-lecture-only |
| About | Brand | About Seminarroom \| … | |
| Programs | Catalog | Our Programs \| … | |
| IIP / CRP / AI | Program | {Name} \| Seminarroom | |
| Contact | Convert | Contact \| Seminarroom | |

Also: unique meta descriptions; canonical URLs; OG/Twitter images; `sitemap.xml`; `robots.txt`; Organization JSON-LD; BreadcrumbList; FAQ where present; Course schema only if AI page qualifies and claims stay accurate.

**Redirects:** all `/quantaskills/*` → `/programs/ai-training-for-placements`.

---

## 4. Performance plan

- SSG for marketing pages  
- `next/image` with sizes; hero priority  
- `next/font` self-host  
- Minimal client JS; no jQuery/Owl  
- Lazy below-fold sections/images  
- Targets: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; Lighthouse 90+ aspirational  

---

## 5. Accessibility (WCAG 2.2 AA)

- Semantic landmarks and heading order (one H1)  
- Keyboard nav; visible focus  
- Colour contrast  
- Text alternatives for informative images; empty alt for decorative  
- Form labels + error announcements  
- Accordion/carousel patterns if used  
- `prefers-reduced-motion`  
- Touch targets ≥44px  
- Skip link  

## 6. Responsive checklist

Validate 360, 390, 768, 1024, 1440, 1920 — no overflow, no clipped CTAs, stacked sections on small screens.
