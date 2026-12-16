# 11 — Testing & Deployment

## 1. Testing checklist

### Functional
- [ ] All routes render 200
- [ ] Header/footer links correct
- [ ] Program dropdown + mobile drawer
- [ ] CTAs land with correct query prefs
- [ ] Form: valid submit, invalid errors, honeypot ignored, consent required
- [ ] Legacy `/quantaskills/*` 301 to AI page
- [ ] 404 page exists

### Content
- [ ] Approved stats only
- [ ] No Quantaskills brand in UI copy
- [ ] No Amrita award
- [ ] Placeholders for phone/email/address/LinkedIn
- [ ] Testimonials/stories/speakers match approved lists

### Visual / responsive
- [ ] 360–1920 layouts
- [ ] Chrome, Edge, Firefox, Safari (latest)
- [ ] Images not distorted; logos aligned

### A11y
- [ ] Keyboard-only pass
- [ ] axe/Lighthouse a11y
- [ ] Reduced motion

### SEO / perf
- [ ] Titles/metas unique
- [ ] sitemap + robots
- [ ] OG tags
- [ ] Lighthouse performance spot-check

### Analytics
- [ ] GTM container loads only with documented consent approach
- [ ] Key events fire in preview

---

## 2. Deployment (Hostinger)

1. Provision Hostinger Node hosting when server purchased  
2. Set env: form mail/webhook secrets, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_APP_URL` (seminarroom-app), GTM ID  
3. Build: `npm ci && npm run build`  
4. Start: `npm run start` (or Hostinger Node settings: app root, Node version 20+)  
5. Staging subdomain first; QA checklist  
6. Point `seminarroom.in` DNS when ready (client-owned change)  
7. Verify SSL, redirects, www canonical  
8. Confirm seminarroom-app link from marketing site  

**Rollback:** keep previous build artifact / Hostinger prior deployment; DNS unchanged until staging signed off.

**Migration:** Launch new site with Quantaskills redirects live day-one to protect equity.

---

## 3. Security / privacy (site scope)

- HTTPS only  
- Server-side validation + sanitization  
- Security headers (CSP baseline, X-Frame-Options, Referrer-Policy)  
- Secrets in env only  
- Privacy + Terms pages before collecting personal data at scale  
- Dependency audit (`npm audit`) before first production deploy  
