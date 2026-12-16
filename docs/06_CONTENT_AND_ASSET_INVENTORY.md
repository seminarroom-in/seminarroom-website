# 06 — Content & Asset Inventory

## 1. Content inventory

| Content | Source | Action | Notes |
| --- | --- | --- | --- |
| Tagline | Brochure | Retain | Hero / About |
| Who We Are | Brochure + site | Rewrite shorter | Institutional voice |
| Process Map / Identify / Manage | Brochure | Retain structure | How it works |
| Why Us (6 points) | Brochure | Retain / lightly edit | Differentiators |
| IIP overview + approach | Brochure + site | Rewrite for web scan | Program page |
| IIP examples (subjects / problems) | Brochure + site | Retain verified; fill partner names where known | Zoho example verified |
| CRP overview + Acquire–Conquer | Brochure | Retain | Program page |
| CRP domains & tools | Brochure + site | Consolidate | Avoid duplicate lists |
| AI Training for Placements | Former Quantaskills (rebranded) | Rewrite as single program | No Quantaskills name; no 3 tracks |
| Format labels | Client list | Retain | Chips only; propose 1-liners |
| Impact stats 2026 | Client screenshot | Retain as SoT | Supersedes brochure stats |
| Student success stories | Brochure | Retain | Consent approved |
| Faculty & student testimonials | Brochure + site | Merge verified set | SSR |
| Previous speakers | Brochure + site | Retain partial list | Non-employee framing |
| Partner institutions | Site logos + brochure | Retain consented | Consistent treatment |
| Corporate associations | Site | Retain with disclaimer if needed | |
| Contact / founders phones | Brochure | Do not publish yet | Placeholders |
| Amrita award | Quantaskills pages | Remove | Client: not required |
| LPA / salary charts | Quantaskills | Soften to approximate only | No figurative charts |
| Quantaskills brand copy | Live site | Remove from public IA | Redirects only |

### Proposed format one-liners (for approval)

| Format | Proposed definition |
| --- | --- |
| Certificate | Structured courses that build job-ready skills with evaluation and certification. |
| Workshop | Hands-on, facilitator-led sessions focused on tools and applied practice. |
| Seminar | Focused expert sessions that connect academic topics to industry practice. |
| FDP | Faculty Development Programs that strengthen industry-aligned teaching. |
| Guest Lecture | Industry practitioner sessions hosted for institutional cohorts. |

---

## 2. Asset inventory

| Asset | Source | Intended use | Spec guidance | Status |
| --- | --- | --- | --- | --- |
| seminarroom-logo.svg | seminarroom-app `public/brand` | Header, footer | SVG | In use (preferred over archive wordmark) |
| seminarroom-mark / favicons | seminarroom-app | Favicons | PNG | In use |
| Hero | Archive `banner/hero_image.png` | Homepage hero | WebP ~241 KB | `public/images/hero/hero.webp` |
| Institution logos (19) | Archive `logo/` | Partners / Home | SVG vectors or WebP | `public/partners/institutions/` |
| Corporate logos (8) | Archive `logo/` | Partners / IIP examples | WebP extracted | `public/partners/corporate/` |
| Speaker portraits (8) | Archive `photos/` | Experts / Home | WebP | `public/speakers/` |
| Testimonial photos | Harish Babu, Keerthan Kumar | Success Stories / Home | WebP | Same speakers folder |
| Feature icons | Archive true-vector SVGs | Why Us | SVG | `public/icons/` |
| Program category marks | Archive commerce/tech/food/premium | CRP | WebP | `public/programs/` |
| Subtle backgrounds | `html_bg.svg`, `connect_bg_img.svg` | Optional atmosphere | SVG | `public/images/hero/` |

**Optimization:** SVG-wrapped bitmaps from the archive were extracted and converted to WebP via `scripts/optimize-assets.mjs`. True vectors (Akash, Rathinam, IMED, ISME, feature icons) kept as SVG. Filenames normalized to kebab-case for Hostinger/Linux.

**Rule:** Do not use low-res brochure screenshots as final website assets when higher-quality originals exist.

---

## 3. Archive reuse — skipped / do not publish

- Archive `seminar_logo.svg` / `footer_logo.svg` (low-res embedded PNG wordmark)
- Decorative marquee ribbons, scrolling wordmarks, lamp/star/clouds, carousel arrows
- Unused comps: `crp_image`, `iip_image`, `contactus_bg_gradient_img` (5+ MB), flattened `testimonial.svg`
- Homemade Excel-style icon; oversized unused tool wrappers (Canva/AWS/SQL) not imported for MVP
- Quantaskills-era name-only corporate list (Cognizant/TCS/…) replaced by file-backed archive logos

---

## 4. Missing assets to request from client

1. Higher-resolution originals for Moushmi Dhar and Mekin Maheshwari portraits (card-size only today)  
2. Photos for Roopa Kamath and Suresh Narasimha (text-only on site)  
3. Student success-story photographs (names only today)  
4. Final contact block (phone, email, address)  
5. Final LinkedIn public URL (archive JSON-LD suggests `/company/seminar-room/` — not auto-published)  
6. Optional: cleaner true-vector Seminarroom wordmark if a newer master exists  

---

## 5. Other local collateral (reference only)

Downloads include FDE/GKT decks, AI program decks, training/placement booklets, flex creatives. Use only after explicit content approval for any excerpt.

Archive root used for this import: `D:\Quantaskills\Seminarroom Website\Seminarroom Website`.
