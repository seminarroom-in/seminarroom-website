# 07 — Creative Direction & Design System

## 1. Creative direction (locked)

**Primary reference:** https://elevate-success.com/  
**Concept name:** Contemporary industry–academia partner (Elevate-informed)

### Concept
A premium institutional partner site: calm confidence, clear hierarchy, proof-first storytelling. Seminarroom bridges campuses and industry — the UI should feel boardroom-credible with aspirational warmth, not startup-gimmick or LMS dashboard.

### Colour direction
Evolve brochure purple into a restrained system:
- Deep ink / near-black for text
- Seminarroom purple as primary (actions, key headings)
- Soft lavender / mist backgrounds for section rhythm
- Warm accent sparingly (stats underline / highlights) — inspired by Elevate’s yellow underline restraint, not rainbow pills
- White / off-white surfaces; avoid flat single-colour full pages

### Typography
- Display / headings: distinctive geometric or neo-grotesk (e.g. **Outfit** or **Sora**) — not Inter/Roboto/Arial
- Body: highly readable sans (e.g. **Source Sans 3** or **DM Sans**)
- Clear scale; generous line-height for body; tight for display

### Visual language
- Full-bleed authentic photography in hero
- Minimal illustration; SVG icon system for process/formats
- Logo grids with consistent optical sizing
- Avoid glassmorphism, neon glow, excessive gradients, emoji

### Layout
- One composition per first viewport
- One job per section
- Cards only when interaction needs a container; default no cards in hero
- Wide content measure ~1120–1200px; generous section padding

### Motion
- Hero fade/slide entrance
- Scroll reveal (subtle, once)
- Stat count-up when in view
- Button hover; reduced-motion: disable non-essential motion

### Brand personality
Premium · Trustworthy · Clear · Aspirational · Human

---

## 2. Directions considered (for record)

| # | Direction | Verdict |
| --- | --- | --- |
| 1 | Premium corporate institutional (navy/serif) | Strong trust; less distinctive vs Elevate path |
| 2 | Energetic student-centric | Too B2C for primary institutional buyer |
| 3 | Elevate-informed contemporary partner | **Selected** — balances credibility + aspiration |

---

## 3. Design tokens (proposed — implement as CSS variables)

### Colour

```text
--color-brand-900: #2A1040;   /* deep purple ink */
--color-brand-700: #5B2B8A;   /* primary */
--color-brand-500: #7C3AED;   /* interactive accent (use sparingly) */
--color-brand-100: #F3EAFB;   /* soft wash */
--color-accent:    #E8B84A;   /* highlight underline / focus accent */
--color-ink:       #14121A;
--color-ink-muted: #5C5666;
--color-surface:   #FFFFFF;
--color-surface-2: #F7F5F9;
--color-border:    #E6E1EC;
--color-success:   #0F7B4A;
--color-danger:    #B42318;
--color-focus:     #E8B84A;
```

Contrast: body text on surfaces ≥ 4.5:1; large headings ≥ 3:1.

### Typography scale (rem, 16px root)

| Token | Size | Weight | Line-height | Use |
| --- | --- | --- | --- | --- |
| display | 3rem / 2.25 rem md | 700 | 1.1 | Hero H1 |
| h1 | 2.25rem | 700 | 1.15 | Page titles |
| h2 | 1.75rem | 650 | 1.2 | Sections |
| h3 | 1.25rem | 600 | 1.3 | Subsections |
| body | 1.0625rem | 400 | 1.65 | Body |
| small | 0.875rem | 400 | 1.5 | Meta, footer |
| label | 0.8125rem | 600 | 1.4 | Overlines, chips |

### Spacing (4px base)
`4, 8, 12, 16, 24, 32, 48, 64, 96, 128`

### Grid
- Columns: 12 desktop, 4 mobile  
- Gutter: 24px desktop / 16px mobile  
- Container: `min(100% - 2rem, 72rem)`  

### Breakpoints
`360 · 390 · 768 · 1024 · 1280 · 1440 · 1920`

### Radius & elevation
- Radius: `4` controls, `8` panels, `999` chips only when needed  
- Shadows: one soft level max; prefer borders over multi-layer shadows  

### Components (token-level)
- **Buttons:** primary (brand fill), secondary (outline), tertiary (text)  
- **Links:** underline on hover/focus; never color-only  
- **Chips:** format labels; high contrast text  
- **Forms:** 44px min touch; visible labels; error text associated via `aria-describedby`  
- **Focus:** 2px accent ring, offset 2px  

### Animation guidelines
- Duration 200–400ms; easing `cubic-bezier(0.2, 0.8, 0.2, 1)`  
- Honor `prefers-reduced-motion: reduce`  
- No page-blocking loaders for marketing content  

### Font loading
- `next/font` self-host; subset latin; `display: swap`  
- Confirm OFL/license for chosen families before production  

---

## 4. Imagery style
Authentic campus sessions, expert interactions, student collaboration. Prefer real Seminarroom photography over generic stock. Full-bleed hero; no floating sticker overlays.
