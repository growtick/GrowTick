# Pre-launch checklist (PRD §07)

Status key: ✅ built and tested in code · 🔧 needs accounts/setup (see README) · 📝 needs Growtick content/decision

| # | Item | Status | How to verify |
|---|---|---|---|
| 1 | Access control: admin roles and 2FA working | ✅ code · 🔧 | RLS requires `aal2` on every admin policy. After Supabase setup: sign in, enrol TOTP, test each role |
| 2 | Logo animation plays once, under 50 KB | ✅ final logo (PRD 2), 7 KB WebP, 0.7 s fade-in | Fixed size (CLS 0); none with reduced motion |
| 3 | PageSpeed 90+ on all pages, 95+ on home (mobile) | ✅ locally: home 99–100, inner pages 99–100 (Lighthouse CI, 8 pages) | Re-run PageSpeed Insights on the live URL |
| 4 | Security: HTTPS, WAF, headers, form rate limit | ✅ headers, CSP, honeypot, Turnstile, 5/IP/hour · 🔧 WAF/HTTPS in Cloudflare | securityheaders.com on the live URL |
| 5 | SEO: meta tags, schema, sitemap, Search Console | ✅ tags/schema/sitemap · 🔧 Search Console | Submit `/sitemap-index.xml` in Search Console |
| 6 | Error handling: 404, form failure fallback, uptime alerts | ✅ 404 + fallback · 🔧 uptime monitor | Stop the DB → form shows Call/WhatsApp + Retry |
| 7 | Database: leads saving, daily backups | ✅ code · 🔧 Supabase plan for 30-day backups | Submit a real enquiry; check Admin → Leads + email |
| 8 | Dark mode checked on every page | ✅ | Toggle in header; follows device on first visit |
| 9 | Hero visual | ✅ PRD 2: pure-CSS card from the reference design (no image) | — |
| 10 | Links: Google Business, Instagram, directories updated | 📝 🔧 | Add the site link on GBP, Instagram bio, WhatsApp Business, Justdial/IndiaMART/Sulekha (same name/phone/address) |
| 11 | No master account: 2 owner admins on every service | 🔧 | Admin → Users warns if fewer than 2 owners; repeat for GitHub, Cloudflare, Supabase, Resend, registrar |
| 12 | Locked: domain transfer lock, protected main branch | 🔧 | Registrar + GitHub branch protection |
| 13 | MD file backup in Git repository | ✅ | `content/` + weekly **Content backup** workflow |
| 14 | Testimonials page live with at least 3 real entries | 📝 | Add in Admin → Testimonials (tick consent), Publish |
| 15 | FAQ page live | ✅ page · 📝 answers | Fill answers in Admin → FAQs |
| 16 | Favicon on all browsers and phone home screen | ✅ final triangle mark | 16/32/180/512 + SVG + manifest (`node scripts/build-brand.mjs`) |
| 17 | Share to WhatsApp and WhatsApp chat buttons tested | ✅ | Floating button, footer share, service-page share |
| 18 | Home page only hero + carousel + contact, < 500 KB; carousel loops, swipes, pauses | ✅ 75 KB (incl. 48 KB Inter font) | `npm run check:budgets` enforces 3 sections and budgets |

## Open questions from the PRD (fill in `src/config/site.ts`)

1. Is ₹400–900 monthly or yearly, and what decides the price? → `hostingFee`
2. Show course fees or "on request"? → `showCourseFees` + `src/pages/academy.astro`
3. Office address and city → `address`, `mapEmbedUrl`, `googleBusinessUrl` (city is a placeholder "Bengaluru")
4. Domain name → `src/config/build.mjs`, `wrangler.jsonc`, GitHub variable `SITE_URL`
5. Alert email → `ALERT_EMAIL_TO` secret. WhatsApp alert (PRD 2): after saving, the visitor's own WhatsApp opens with the enquiry pre-filled to +91 95130 59059 (auto on phones, button on desktop) — no WhatsApp API account needed
6. "No master" / "locked" — implemented as the PRD assumes
7. Testimonials and photos with written consent → Admin → Testimonials

Final gate: `npm run build && npm run check:budgets -- --strict` must pass.

## PRD 2 (website PRD 2 — growtick.in)

| Done when | Status | Notes |
|---|---|---|
| Final logo everywhere, old logo removed | ✅ | Header, footer (white), dark mode (white), favicon, link preview. `npm run check:budgets` fails if the old "G" returns |
| Profile pictures (WhatsApp group, WhatsApp Business, Instagram, Google Business) | 📝 upload | `brand-kit/profile-mark-white.png` / `profile-mark-dark.png` (1080²) |
| Home page has only hero, services carousel and contact | ✅ | No logo in the hero |
| Points float right to left | ✅ | Pause on hover/touch/focus; each opens its page; GST course included |
| All menu pages live with HTML-file design and content | ✅ | About, Services, Academy, Podcast (new), FAQ, Testimonials, Contact |
| Team cards on About | ✅ · 📝 photos | Add `public/team/{naveen-jain,gaurav-jain,yash-jain}.webp` (square ≥ 800 px, same background); initials show until then |
| GST Compliance course on Academy page with poster and Enrol Now | ✅ | Poster image: `node scripts/build-poster.mjs` (evergreen top part — no date/fee) |
| Contact form saves and alerts | ✅ code · 🔧 secrets | Supabase + Resend email + WhatsApp from the visitor's device |
| PageSpeed targets met | ✅ locally | Re-check on the live URL |
| Testimonials: real reviews only | ✅ samples removed · 📝 | Add the client's own words + consent for AadiSparsh, JainGenius, Parasmaniimpex; empty state links to Google reviews |
| Map + Google Business link | ✅ · 📝 confirm | Map searches "Growtick, Chickpet, Bengaluru" — replace `mapEmbedUrl` with the listing's own *Share → Embed a map* URL for an exact pin |
| Search Console | 🔧 | Paste the HTML-tag token into `googleSiteVerification` in `src/config/site.ts`, then submit `/sitemap-index.xml` |
| Production content in Supabase | 🔧 | Production builds read content from Supabase: run `npm run seed` (or edit in Admin) to load the 4 new FAQs, new FAQ order, the About text without the team list, and delete the 3 sample testimonials |

