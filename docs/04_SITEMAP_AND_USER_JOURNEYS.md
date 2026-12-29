# 04 — Sitemap & User Journeys

## 1. Recommended sitemap

```
/                                   Home
/about                              About Us
/programs                           Our Programs (index + format chips)
/programs/industry-inspiration      IIP
/programs/corporate-readiness       CRP
/programs/ai-training-for-placements  AI Training for Placements
/for-institutions                   For Institutions
/for-students                       For Students
/for-experts                        For Industry Experts
/partners                           Partners
/success-stories                    Success Stories
/contact                            Contact / Enquire
/privacy                            Privacy Policy
/terms                              Terms and Conditions
```

**Not in nav (no dedicated pages):** Certificate, Workshop, Seminar, FDP, Guest Lecture — chips on `/programs` and `/for-institutions` only.

**Legacy redirects (301):**
- `/quantaskills` → `/programs/ai-training-for-placements`
- `/quantaskills/` → same
- `/quantaskills/ai-engineer` → same
- `/quantaskills/forward-deployed-engineer` → same
- `/quantaskills/ai-generalist` → same
- `/quantaskills/thank-you.html` → `/contact?submitted=1` or thank-you state on contact

---

## 2. Navigation

### Header (desktop)
- Logo → `/`
- About
- Programs ▾ (IIP, CRP, AI Training for Placements)
- For Institutions
- Success Stories
- Primary CTA: **Partner With Us** → `/contact?type=institution`

Sticky header on scroll; compact height; visible focus states.

### Mobile
- Hamburger → full-screen or drawer panel
- Same links + CTA
- `aria-expanded` synced; focus trap while open; Esc to close

### Footer
- Company blurb (short)
- Programs links
- Audience links
- Partners · Success Stories · Contact
- Privacy · Terms
- Social: Instagram, Facebook, LinkedIn (placeholder)
- Contact placeholders
- Copyright © Seminarroom Education Private Limited

### Breadcrumbs
Required on all inner pages below Home (visual + schema).

---

## 3. Internal linking strategy

- Home offerings → each program page  
- Program pages → For Institutions + Contact  
- For Students → AI Training + Success Stories  
- For Experts → Contact (`type=expert`)  
- Partners ↔ Success Stories  
- Footer mirrors primary IA  

---

## 4. User journeys

### Institutions
1. Enter via Home / For Institutions / Partner CTA / organic “industry guest lecture colleges”
2. Scan stats → offerings → how it works → partners → faculty testimonial
3. CTA: Book consultation / Partner With Us
4. Contact form: role = Institution; program interest optional
5. Success message; sales follow-up from the ops app’s Enquiries screen (not a CRM build)

### Students
1. Enter via Home / For Students / AI program / social
2. Understand IIP/CRP exposure + AI Training for Placements
3. Read success stories; approximate outcomes (soft)
4. Enquire as Student

### Industry experts
1. Enter via For Experts / “Want to join as expert” CTA
2. See speaker framing and institutional reach
3. Enquire as Expert / Partner

---

## 5. Conversion strategy (summary)

| Page | Primary CTA | Secondary CTA |
| --- | --- | --- |
| Home | Partner With Us | Explore Programs |
| Programs index | Enquire | View program |
| IIP / CRP | Partner / Enquire | Download nothing (no brochure gate unless later) |
| AI Training for Placements | Enquire about AI Training | Contact |
| For Institutions | Book consultation | View programs |
| For Students | Explore AI Training | Success stories |
| For Experts | Become an expert | Contact |
| Success Stories | Partner With Us | Enquire |
| Contact | Submit enquiry | — |

One shared enquiry form with `enquiryType` (Institution | Student | Expert | Corporate | Other). Avoid collecting unnecessary fields.
