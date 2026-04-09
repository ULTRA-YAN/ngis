# SigCraft — Full Build Plan

**Repo:** https://github.com/ULTRA-YAN/ngis
**What it is:** "Canva for Email Signatures" — a freemium SaaS that lets anyone build a professional HTML email signature in under 2 minutes.
**Target users:** Solopreneurs, SMBs (5-25 people), nonprofits, students
**Pricing:** Free (1 sig, watermark) / Pro $6/mo / Teams $3/user/mo / Free for nonprofits & students

---

## Setup

```bash
git clone https://github.com/ULTRA-YAN/ngis.git
cd ngis
npm install
cp .env.local.example .env.local   # fill in keys
npm run dev
```

---

## Tech Stack

| Layer | Tool |
|-------|------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 + CSS custom properties |
| Auth | Clerk (@clerk/nextjs) |
| Database | Supabase (Postgres + Storage) |
| Payments | Stripe (Checkout + Customer Portal) |
| Email HTML | MJML (server-side compilation) |
| Drag-and-drop | @dnd-kit/core + @dnd-kit/sortable |
| Email sending | Resend |
| Confetti | canvas-confetti |
| Validation | Zod |
| Icons | Lucide React |

---

## What's Built (Complete)

### Core Editor (fully functional)
- Drag-and-drop block-based signature builder
- 7 block types: Photo, Name & Title, Contact Info, Social Links, Logo, Divider, CTA Banner
- Each block: draggable, toggleable on/off, expandable config form
- 2 layout modes: Two Column and Single Column
- 5 template presets: Classic, Minimal, Bold, Elegant, Corporate
- Switching templates rearranges blocks but preserves user data
- All output is table-based inline-styled HTML (works in Gmail, Outlook, Apple Mail, Yahoo, Thunderbird)
- Live preview with Desktop / Mobile (375px) / Dark Mode views
- Mock email client chrome (From/To/Subject headers, email body, signature separator)
- Copy HTML to clipboard + Export button
- HTML code view with syntax display

### Onboarding
- 3-step welcome overlay on first visit (Pick template → Enter info → Copy/paste)
- Confetti celebration on first HTML copy (canvas-confetti, dynamically imported)
- Enhanced progress bar with encouraging messages
- localStorage-backed — only shows once
- Landing page links to /editor/new (no signup wall)

### Email Sandbox
- "Send test" button in editor → modal with email input
- POST /api/signatures/test-email sends via Resend
- Rate limiting (3/hour free, 10/hour pro)
- GET /api/signatures/test-email/status returns availability
- Graceful degradation when Resend key not configured

### Email Tracking
- GET /api/t/[id] — 1x1 transparent tracking pixel (43 bytes, no-cache)
- GET /api/r/[id] — click redirect endpoint (logs click, 302 redirects)
- POST /api/signatures/track — generates tracked signature HTML (injects pixel + wraps links)
- Tracking injection utilities: injectTrackingPixel(), wrapLinksForTracking(), extractLinksFromHtml()
- Analytics dashboard at /analytics with demo data (opens, clicks, rates, top links, activity feed)

### Infrastructure (wired up, needs real API keys)
- Clerk auth: sign-in/sign-up pages, webhook syncs users to Supabase
- Supabase: 4 SQL migrations (schema, RLS policies, storage buckets, tracked links)
- Stripe: checkout session helper, customer portal, subscription webhook handlers
- MJML: server-side compilation endpoint at /api/signatures/compile
- Zod-validated environment variables
- Plan enforcement: canUserDo(plan, action) helper

### Pages
- / — Landing page with hero, interactive demo, features grid, CTA
- /pricing — 3-tier pricing (Free/Pro/Teams) + Nonprofits & Students
- /editor/[id] — The main editor (drag-and-drop block builder)
- /dashboard — User's signatures overview (empty state)
- /analytics — Email tracking dashboard (demo data)
- /brand-kit — Brand kit placeholder (Pro feature)
- /settings — Account settings placeholder
- /settings/billing — Billing/upgrade placeholder
- /sign-in, /sign-up — Clerk auth pages

---

## Project Structure

```
src/
├── app/
│   ├── (marketing)/           # Public: landing page, pricing
│   ├── (app)/                 # Authenticated: dashboard, editor, analytics, settings
│   ├── (auth)/                # Clerk sign-in/sign-up
│   └── api/
│       ├── t/[id]/            # Tracking pixel endpoint
│       ├── r/[id]/            # Click redirect endpoint
│       ├── signatures/
│       │   ├── compile/       # MJML compilation
│       │   ├── test-email/    # Send test email + status
│       │   └── track/         # Generate tracked HTML
│       └── webhooks/          # Clerk + Stripe webhooks
├── components/
│   ├── editor/                # Block list, configs, preview, overlays
│   ├── layout/                # Nav, sidebar, footer, theme toggle
│   └── ui/                    # Button, Input, Card, Badge, Modal, Tooltip, Spinner
├── hooks/                     # use-onboarding
├── lib/
│   ├── blocks/                # defaults, presets
│   ├── clerk/                 # User sync to Supabase
│   ├── email/                 # Resend client, templates, rate limiting
│   ├── mjml/                  # MJML compile + sample templates
│   ├── stripe/                # Client, config, checkout, portal
│   ├── supabase/              # Browser, server, admin clients
│   └── tracking/              # Pixel injection, link wrapping
├── types/                     # blocks, database, onboarding, plans, signature
supabase/
├── migrations/                # 4 SQL files (schema, RLS, storage, tracked links)
└── seed.sql                   # Template seed data
```

---

## What Needs to Be Done

### Priority 1: Wire Up Real Services (1-2 hours)
These are the API keys that make the app fully functional:

1. **Clerk** (auth) — https://dashboard.clerk.com
   - Create app → get NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY + CLERK_SECRET_KEY
   - Set up webhook → point to YOUR_DOMAIN/api/webhooks/clerk → get CLERK_WEBHOOK_SECRET
   - Re-add auth middleware: create src/proxy.ts (Next.js 16 replacement for middleware.ts)

2. **Supabase** (database) — https://supabase.com/dashboard
   - Create project → get NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY + SUPABASE_SERVICE_ROLE_KEY
   - Run the 4 SQL migrations in the SQL editor (supabase/migrations/ in order)
   - Run seed.sql for initial templates

3. **Stripe** (payments) — https://dashboard.stripe.com
   - Create "SigCraft Pro" product: $8/month + $72/year prices
   - Create "SigCraft Teams" product: $3/user/month price
   - Get STRIPE_SECRET_KEY + NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
   - Set up webhook → point to YOUR_DOMAIN/api/webhooks/stripe → get STRIPE_WEBHOOK_SECRET
   - Copy price IDs to STRIPE_PRICE_PRO_MONTHLY, STRIPE_PRICE_PRO_ANNUAL, STRIPE_PRICE_TEAMS

4. **Resend** (test emails) — https://resend.com
   - Sign up (free: 100 emails/day) → get RESEND_API_KEY

5. **Vercel** (hosting) — https://vercel.com
   - Import the GitHub repo → add all env vars → deploy

### Priority 2: Auth Flow Restoration
- Create src/proxy.ts with Clerk auth protection (Next.js 16 uses proxy.ts not middleware.ts)
- Restore ClerkProvider in src/app/layout.tsx (currently commented out)
- Restore useUser/useAuth hooks in marketing-nav.tsx and app-sidebar.tsx
- Pre-fill editor fields from Clerk profile (name, email, avatar)

### Priority 3: Save Signatures to Database
- Wire up the editor to save/load signatures to Supabase
- Create server actions or API routes for CRUD operations on signatures table
- Load signature list on dashboard page
- Implement "save" button in editor that writes blocks_json + layout_mode + compiled_html

### Priority 4: Stripe Checkout Integration
- Add "Upgrade to Pro" button on pricing page that creates a Stripe Checkout session
- Handle checkout success → update user plan in Supabase
- Add billing portal link on settings/billing page
- Gate premium features behind plan checks (canUserDo helper exists)

### Priority 5: Real Analytics Data
- Replace demo data in /analytics with real Supabase queries
- Query tracking_events for opens, link_clicks for clicks
- Add date range filtering
- Real-time updates via Supabase subscriptions

### Priority 6: More Templates
The build plan calls for 20+ templates across 5 categories:
- Corporate Clean
- Creative Pro (photographers, designers, marketers)
- Minimal Text (best for deliverability)
- Nonprofit Impact (donation CTA, mission tagline)
- Student/Early Career (portfolio link, university branding)
Currently have 5 templates. Need 15+ more.

### Priority 7: Chrome Extension (Phase 2 from original plan)
- Auto-inject signature into Gmail compose window
- Insert tracking pixel into outgoing emails
- Wrap signature links through tracking redirect
- Badge showing unread open notifications
- Use Plasmo or WXT framework

### Priority 8: Marketing & SEO (Phase 4 from original plan)
- Blog infrastructure (MDX-based)
- Programmatic SEO pages: /templates/[profession]-email-signature
- Installation guides: /guides/[client]-email-signature-setup
- Competitor comparison: /compare/[competitor]-alternative
- French language support for Quebec market (Bill 96 compliance)

### Priority 9: Team Features (Phase 3 from original plan)
- Organization/team management
- Admin creates templates → assigns to members
- Members personalize (name, title) but can't change brand
- Banner campaign feature (rotating CTAs)
- Team analytics dashboard

---

## Database Schema (Already in migrations)

```
users (clerk_id, email, name, plan, stripe_customer_id)
organizations (name, owner_id, plan, max_users)
org_members (org_id, user_id, role)
signatures (user_id, name, template_id, data_json, blocks_json, layout_mode, compiled_html)
brand_kits (user_id, colors_json, fonts_json, logo_url, social_links_json)
templates (name, category, mjml_template, is_premium)
tracking_pixels (signature_id, user_id, pixel_url)
tracking_events (pixel_id, event_type, ip_country, user_agent)
link_clicks (signature_id, user_id, original_url)
tracked_links (signature_id, user_id, original_url)
```

Storage buckets: avatars, logos, template-previews

---

## Pricing Model

| Tier | Price | Key Features |
|------|-------|-------------|
| Free | $0 | 1 signature, 5 templates, watermark |
| Pro | $6/mo annual / $8/mo monthly | Unlimited sigs, all templates, brand kit, tracking, no watermark |
| Teams | $3/user/mo (min 3) | Centralized management, banner campaigns, team analytics |
| Nonprofits | Free Teams (15 users) | Verified via TechSoup |
| Students | Free Pro | Verified via .edu email |

---

## Key Architectural Decisions

- **Block-based editor** not form-based: Users arrange signature elements as draggable blocks. Templates are presets that set block order + layout + styling.
- **Table-based HTML only**: All output uses `<table>` + inline styles for email client compatibility. No CSS classes, no flexbox, no grid.
- **MJML server-only**: Heavy package, compiled via API route. Client-side uses lightweight template generators for live preview.
- **Clerk for auth, Supabase for DB only**: Webhook keeps users table synced. Service role key for server operations.
- **Tracking via invisible pixel + link redirect**: Industry-standard approach. ~60-70% open accuracy, ~99% click accuracy.
- **Light theme default**: Professional signature builder benefits from light UI since signatures are previewed on white backgrounds.

---

## Revenue Targets (from original plan)

| Month | MRR Target |
|-------|-----------|
| 1 | $50 |
| 3 | $400 |
| 6 | $1,500-$2,500 |
| 12 | $4,000-$6,000 |
| 18 | $8,000-$12,000 |

---

## Environment Variables Needed

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
CLERK_WEBHOOK_SECRET=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_PRO_MONTHLY=
STRIPE_PRICE_PRO_ANNUAL=
STRIPE_PRICE_TEAMS=
RESEND_API_KEY=
NEXT_PUBLIC_APP_URL=
```
