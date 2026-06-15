# SPAPI Audit — spapiaudit.co.uk

Premium B2B lead-generation website for **SPAPI Audit**, an advisory firm helping ecommerce software companies prepare for Amazon SP-API security assessments.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion, Supabase, Resend, and Cal.com.

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in every variable in `.env.local`. Required:
- `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase project → Settings → API
- `SUPABASE_SERVICE_ROLE_KEY` — same page (server-only, never expose to browser)
- `RESEND_API_KEY` — from Resend dashboard
- `RESEND_FROM_EMAIL` — a verified Resend sending domain/email
- `LEAD_NOTIFICATION_EMAIL` — your inbox for new-lead alerts
- `ADMIN_PASSWORD` — strong password for `/admin` (min 16 chars)

### 3. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. In the Supabase SQL editor, run `migrations/001_initial.sql` in full.
3. Seed the eight articles:

```bash
npx tsx migrations/002_seed_articles.ts
```

### 4. Run locally

```bash
npm run dev
```

---

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, trust section, problem cards, services preview, checklist accordion, process timeline, lead magnet, CTA |
| `/services` | Full services with pricing |
| `/pricing` | Pricing cards + FAQ accordion (JSON-LD FAQPage) |
| `/about` | About — founder section [PLACEHOLDER] |
| `/contact` | Contact form + Cal.com inline booking |
| `/resources` | Resources index (published articles from Supabase) |
| `/resources/[slug]` | Article page with Article + BreadcrumbList JSON-LD |
| `/privacy` | Privacy Policy |
| `/cookies` | Cookie Policy |
| `/terms` | Terms of Service |
| `/admin` | Admin panel (password-protected) |
| `/admin/leads` | Leads table — status, notes, CSV export |
| `/admin/articles` | Articles CRUD — list, create, edit, delete, markdown editor + preview |

---

## Admin Panel

Go to `/admin` and enter the `ADMIN_PASSWORD`. Session is stored as an httpOnly cookie (8-hour expiry).

---

## Lead Magnet

Drop the checklist PDF at:

```
public/the-sp-api-audit-readiness-checklist.pdf
```

The email-gated flow sends a download link via Resend. Without the file the download will 404 — replace with the real PDF before launch.

---

## Deploy to Vercel

1. Push to a git repository.
2. Import at [vercel.com/new](https://vercel.com/new).
3. Add all environment variables in the Vercel project settings.
4. Deploy — Next.js is auto-detected.

---

## Placeholders to Complete Before Launch

- [ ] **`/about` founder section** — name, title, bio, and photo
- [ ] **ICO registration number** — footer and Privacy Policy
- [ ] **Contact/DPO email** — footer, Privacy Policy, Cookie Policy, Terms
- [ ] **Checklist PDF** — `public/the-sp-api-audit-readiness-checklist.pdf`
- [ ] **Legal review** — have all three legal pages reviewed by a solicitor
- [ ] **ADMIN_PASSWORD** — set a strong password in production
- [ ] **Resend sending domain** — verify in Resend dashboard

---

## Entity

**Maia's Company Limited** — company number 07017219 — 232 Shooters Hill Road, London, SE3 8UW.
