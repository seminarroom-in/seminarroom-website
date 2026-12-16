# 01 — Website Audit

**Subject:** https://seminarroom.in/  
**Audit date:** 16 December 2026  
**Scope:** Corporate marketing website only (not LMS/app)

---

## 1. Current live inventory (verified)

| URL | Status | Notes |
| --- | --- | --- |
| `/` | 200 | Guest-lecture / IIP / CRP homepage |
| `/contact` | 200 | Thin name + email form |
| `/quantaskills/` | 200 | AI placement hub (legacy brand) |
| `/quantaskills/ai-engineer` | 200 | Track page |
| `/quantaskills/forward-deployed-engineer` | 200 | Track page |
| `/quantaskills/ai-generalist` | 200 | Thin track page |
| `/quantaskills/thank-you.html` | 200 | `noindex` |
| `/about`, `/partners`, `/privacy`, `/terms`, `/blog` | 404 | Missing |

**Hosting:** Netlify. HTTPS enforced. `www` → apex.

---

## 2. Issue register

| # | Problem | Impact | Improvement | Priority | Status |
| --- | --- | --- | --- | --- | --- |
| A1 | Split brand: homepage = guest lectures; Quantaskills = AI placement | Confused positioning; SEO mismatch | One Seminarroom brand; single AI Training for Placements | P0 | Verified |
| A2 | Conflicting impact stats across pages/brochure | Trust risk | Use approved 2026 “By the Numbers” set only | P0 | Verified; resolved by client |
| A3 | No About / Privacy / Terms while GTM + DPDP language exist | Compliance & trust gap | Add legal + About pages | P0 | Verified |
| A4 | Contact form: name + email only; copy sounds like product support | Lost institutional leads | Audience-aware enquiry form | P0 | Verified |
| A5 | IIP cards missing partner company names; weak image alts | Incomplete proof; a11y/SEO | Complete content + real alts | P1 | Verified |
| A6 | Testimonials JS-injected | Crawler/trust loss | SSR testimonials | P1 | Verified |
| A7 | Duplicate CRP DOM; nested button-in-link; broken aria | UX/a11y debt | Semantic rebuild | P1 | Verified |
| A8 | Expected LPA without soft framing on homepage teaser | Perception risk | Approximate outcome language only | P1 | Verified; policy locked |
| A9 | AI Generalist thin vs FDE depth | Uneven story | Consolidated into one AI page | P2 | Resolved by IA decision |
| A10 | Weak titles/meta/OG; poor heading outline on homepage | SEO ceiling | Full SEO layer in rebuild | P1 | Verified |
| A11 | Amrita award on Quantaskills pages | N/A for new site | Do not include | — | Client: omit |

---

## 3. Retain / improve / remove

### Retain
- IIP and CRP program substance
- Industry expert / previous speaker proof (non-employee framing)
- Consented partner logos, student stories, testimonials
- Enquiry-led conversion pattern (role-aware fields)
- Tagline and industry–academia positioning from brochure

### Improve
- Unified navigation and messaging hierarchy
- Stats consistency (locked set)
- Forms, accessibility, performance, SEO metadata
- Mobile navigation and touch targets

### Remove / replace
- Public “Quantaskills” brand and three-track IA
- Guest-lecture-only title/meta as primary identity
- “Feature feedback” contact framing
- CDN Tailwind + jQuery stack
- Amrita Startup Award callouts
- Conflicting brochure-era stats on the live site

---

## 4. Technical observations (verified)

- Homepage/contact: Tailwind CDN, Owl Carousel, jQuery dual versions, GTM `GTM-5Z8JVK3G`
- Contact: Netlify form; missing labels; honeypot present; unused `smtp.js`
- Quantaskills: separate stylesheet, clearer hierarchy, Course schema on track pages
- Sitemap incomplete / stale comments; no Open Graph on audited pages

---

## 5. Needs further inspection

- Visual QA of logo carousels in a real browser (alts often wrong)
- Dual address pins (560082 vs 560085) — contact remains placeholder until client finals
- Social LinkedIn public URL (placeholder)
- Award certificate artifact — moot (award not publishing)

---

## 6. Audit conclusion

Rebuild as a greenfield Next.js corporate site under one Seminarroom brand. Preserve valuable SEO equity via 301s from `/quantaskills/*` to `/programs/ai-training-for-placements`. Do not refactor the Netlify HTML stack in place.
