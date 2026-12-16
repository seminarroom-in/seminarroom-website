# 08 — Wireframe Plan (Low-Fidelity)

ASCII wireframes describe hierarchy for desktop (~1440), tablet (~768), mobile (~390). Approve before high-fidelity polish beyond the implementation build.

---

## Homepage — Desktop

```
+--------------------------------------------------+
| LOGO    About  Programs▾  Institutions  Stories  | [Partner With Us]
+--------------------------------------------------+
|                                                  |
|  SEMINARROOM                                     |
|  Headline (industry–academia)                    |
|  One supporting sentence                         |
|  [Partner With Us]  [Explore Programs]           |
|  ============ full-bleed visual plane ===========|
|                                                  |
+--------------------------------------------------+
|  75k+   120+   40k+   |  2k+   160+   250+       |
+--------------------------------------------------+
|  Who we are     |  short copy + image            |
+--------------------------------------------------+
|  IIP  |  CRP  |  AI Training for Placements      |
+--------------------------------------------------+
|  Formats: Cert · Workshop · Seminar · FDP · GL   |
+--------------------------------------------------+
|  How it works: 1 — 2 — 3 — 4 — 5                 |
+--------------------------------------------------+
|  Why Seminarroom (differentiator list)           |
+--------------------------------------------------+
|  Domains (chip row)                              |
+--------------------------------------------------+
|  Partner logo grid                               |
+--------------------------------------------------+
|  Expert grid                                     |
+--------------------------------------------------+
|  Success + testimonials                          |
+--------------------------------------------------+
|  Final CTA band                                  |
+--------------------------------------------------+
|  Footer                                          |
+--------------------------------------------------+
```

**Mobile:** Hero stacks (brand → headline → copy → CTAs → image). Stats 2-column. Offerings stack. Steps vertical. Logo grid 2–3 cols. Nav = drawer.

**Rationale:** Matches Elevate proof rhythm while keeping hero to one job; formats as chips avoid nav sprawl.

---

## About

```
Breadcrumb
Title + intro
Approach steps
Leadership (optional photos)
Impact strip
CTA band
```

---

## Programs index

```
Title + intro
Three program rows/blocks (image optional + summary + link)
Format chips + one-liners
Domains
CTA
```

---

## Program detail (IIP / CRP / AI)

```
Breadcrumb
Title + overview
Key points / methodology
Examples or outcomes (AI: soft approximate language)
Benefits
FAQ (optional)
Enquire CTA
```

---

## For Institutions

```
Hero (institutional)
Benefits list
Formats chips
Proof (stats / logos)
CTA enquire
```

---

## Success Stories

```
Filter optional (none for MVP)
Story list (name, college, internship)
Testimonials block
CTA
```

---

## Contact

```
Title
Placeholders: phone · email · address
Form (audience-aware fields)
Social links
```

---

## Responsive rules (all pages)

- No horizontal scroll  
- Tap targets ≥ 44×44px  
- Images never distort; object-fit cover with defined aspect  
- Sticky header collapses padding on scroll  
- CTAs remain visible without competing clusters in hero  

---

## Approval gate

These wireframes + design tokens in `07_` constitute the UI planning gate. Implementation may proceed against this plan; visual refinements can iterate in code review with the client.
