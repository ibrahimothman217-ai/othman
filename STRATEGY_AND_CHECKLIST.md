# Website Strategy, Architecture & Launch Checklist

> **Assumptions Note**: Because the brief contained unfilled `[PLACEHOLDER]` fields, this implementation establishes concrete, labeled assumptions so the site functions immediately without generic filler. Replace any item marked **Assumed / Example** before public launch.

## 1. Labeled Assumptions
- **Agency Name**: `OTHMAN GROUP` (`hello@othmangroup.example` — example email)
- **Location & Service Area (Assumed)**: Chicago, Illinois — serving North American B2B SaaS and growth consumer brands
- **Target Audience & Primary Result (Assumed)**: Growth-stage B2B SaaS and multi-location service/consumer brands seeking lower-CAC qualified pipeline and verifiable return on ad spend
- **Primary Call to Action (Assumed)**: `Book a Strategy Call` (`/contact`)
- **Brand Personality & Color Palette (Assumed)**: Modern, high-trust, editorial — crisp slate-50 canvas (`#F8FAFC`), obsidian slate-950 structural contrast (`#020617`), and Electric Cobalt (`#1D4ED8`) action accent
- **Example Proof Policy**: All 3 case studies, 3 testimonials, 5 partner logo slots, benchmark ranges, and monthly retainer prices are explicitly tagged in the UI as illustrative templates/slots to be replaced with verified client data.

## 2. Website Strategy & Target-User Journey
1. **Proposition (`/`)**: Above-the-fold outcome headline, clear media + creative + CRO positioning, and single dominant primary CTA (`Book a Strategy Call`) paired with secondary proof (`Explore Case Studies`).
2. **Trust & Capabilities (`/`, `/services`)**: Demonstrates full-funnel depth across all 7 disciplines (Paid Social, Google Search/Display, Creative Production, Landing Pages, SEO, Email Marketing, Analytics & CRO) and transparent flat-retainer rules.
3. **Proof & Economics (`/work`, `/pricing`)**: Filterable Challenge → Strategy → Execution → Results breakdowns and an interactive Pipeline & ROAS Estimator to qualify buyers before they book.
4. **Conversion (`/contact`)**: Minimal 5-field inquiry form backed by server-side validation, spam honeypot, rate limiting, and optional CRM webhook forwarding.

## 3. Sitemap
- `/` — Home (12-section conversion landing page)
- `/services` — Deep-dive across all 7 required disciplines
- `/work` — Filterable case study templates
- `/pricing` — Retainer tiers + interactive ROAS/CPL estimator
- `/about` — Agency philosophy, operating principles, senior pod slots
- `/contact` — Validated lead intake + direct click-to-call/email
- `/privacy` — Privacy Policy template + cookie preference trigger
- `/terms` — Terms of Service template
- `/robots.txt` & `/sitemap.xml` — Dynamic SEO crawl directives

## 4. Recommended Stack
- **Frontend**: React 19, TypeScript, Tailwind CSS v4 (`Plus Jakarta Sans` display, `DM Sans` body, `JetBrains Mono` tabular figures)
- **Backend**: Express (`server.ts`) with Vite dev middleware, rate-limited `/api/contact` & `/api/newsletter` endpoints, SSRF-safe webhook forwarding, and dynamic `robots.txt`/`sitemap.xml`

## 5. Setup & Deployment
1. Configure environment variables (see `.env.example`):
   - `APP_URL` — Public site URL for canonical sitemap generation
   - `CONTACT_WEBHOOK_URL` — Optional HTTPS Slack/CRM webhook for lead alerts (server-side only)
   - `VITE_GA_MEASUREMENT_ID`, `VITE_META_PIXEL_ID`, `VITE_GOOGLE_ADS_ID` — Optional consent-gated analytics/pixel IDs
2. Install dependencies: `npm install`
3. Development: `npm run dev` (serves Express + Vite on port 3000)
4. Production build & run: `npm run build` then `npm start`

## 6. Client Supply Checklist Before Launch
- [ ] Connect your real domain (`othmangroup.example` placeholder) and verified email (`hello@othmangroup.example`)
- [ ] Replace sample phone (`+1 (312) 555-0194`) and street address
- [ ] Replace the 5 `Example Partner Slot` cards with approved client logos
- [ ] Replace the 3 illustrative case studies and 3 example testimonial slots with verified client metrics and written approvals
- [ ] Replace the 3 leadership bio slots on `/about` with real team names, roles, and headshots
- [ ] Confirm final monthly retainer pricing in `src/data/agencyData.ts`
- [ ] Have legal counsel review `/privacy` and `/terms` with your registered corporate entity and jurisdiction
- [ ] Add real `VITE_GA_MEASUREMENT_ID`, `VITE_META_PIXEL_ID`, `VITE_GOOGLE_ADS_ID`, and `CONTACT_WEBHOOK_URL` in production secrets
