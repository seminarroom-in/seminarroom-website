# 09 — Frontend Architecture & Component Inventory

## 1. Stack recommendation

| Choice | Decision | Why |
| --- | --- | --- |
| Framework | **Next.js App Router** (TypeScript) | SEO, SSG, routing, Hostinger Node deploy |
| Styling | Tailwind CSS + CSS variables (design tokens) | Speed + token control |
| Content | `content/*.ts` or JSON modules | Simple updates; no custom CMS |
| Forms | Server Action → ops API (Enquiries screen), optional webhook | No CRM |
| Hosting | Hostinger Node | Client decision; link seminarroom-app |
| Analytics | GTM placeholder | Privacy page required |

**Not selected:** Astro (fine for static, but Next matches app-linking and team familiarity with React elsewhere); raw HTML refactor of Netlify site (too much debt).

---

## 2. Project structure

```
src/
  app/                 # routes (App Router)
  components/
    layout/            # Header, Footer, MobileNav
    sections/          # Hero, Impact, Offerings, ...
    ui/                # Button, Chip, Accordion, ...
  content/             # stats, programs, testimonials, partners
  lib/                 # seo helpers, form validation
  styles/              # globals.css tokens
public/
  brand/
  partners/
  speakers/
docs/                  # planning docs
```

---

## 3. Routing

Matches sitemap in `04_SITEMAP_AND_USER_JOURNEYS.md`.  
`next.config` redirects for `/quantaskills/:path*`.

---

## 4. Component inventory

| Component | Purpose | Variants | Used on | A11y notes |
| --- | --- | --- | --- | --- |
| SiteHeader | Nav + CTA | default, scrolled | All | Landmark; current page |
| MobileNav | Drawer | open/closed | All | focus trap, Esc, aria-expanded |
| SiteFooter | Links + social + legal | — | All | nav labels |
| Button | Actions | primary, secondary, tertiary | All | focus ring |
| SectionHeading | Title + support | — | Most | One H1/page |
| Hero | First viewport | home, inner | Home + landings | Reduced motion |
| ImpactStats | Numbers | grid | Home, About | Live region optional for counters |
| ProgramCard / ProgramBlock | Offering summary | — | Home, Programs | Link name descriptive |
| FormatChips | Format taxonomy | — | Programs, Institutions | list semantics |
| ProcessSteps | How it works | — | Home, About | ol |
| FeatureList | Why us | — | Home | |
| LogoGrid | Partners | — | Home, Partners | img alts = org names |
| SpeakerCard | Expert | — | Home, Experts area | |
| TestimonialBlock | Quote | — | Home, Stories | blockquote |
| StoryCard | Success story | — | Stories | |
| CtaBand | Final convert | — | Most | |
| FaqAccordion | FAQ | — | AI page optional | button + aria-expanded |
| EnquiryForm | Lead capture | — | Contact, embeds | labels, errors, live |
| Breadcrumbs | IA | — | Inner | nav + schema |
| SkipLink | A11y | — | All | |

---

## 5. Content modules

- `stats.ts` — approved 2026 figures  
- `programs.ts` — IIP, CRP, AI Training for Placements  
- `formats.ts` — five formats + one-liners  
- `testimonials.ts`, `stories.ts`, `speakers.ts`, `partners.ts`  
- `navigation.ts`, `site.ts` (placeholders for contact/social)  

---

## 6. seminarroom-app linking

Expose configurable `NEXT_PUBLIC_APP_URL` placeholder for future deep links (login/dashboard) in header/footer without hard-coding production secrets.
