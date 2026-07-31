# Laid by Liyah — booking site (POC)

Front-end proof-of-concept for **Laid by Liyah** (Khaliyah R.), a home-based &
travel hairstylist in San Antonio, TX. Clients can browse services, book an
appointment, pay a deposit, and log in to see their appointment details.

Built with **Next.js 16 (App Router) + React 19 + Tailwind CSS v4**.

The three external services — **Supabase** (auth + database), **Stripe**
(deposits), and **SMS** (Twilio) — are wired as *seams*: clean boundaries with a
working mock behind each one. **The whole app runs today with zero credentials.**
Add each real service later by setting env vars — no page or component changes.

---

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

**Demo login:** `demo@laidbyliyah.com` / `demo1234` (or click *Use demo account*
on the login page). The dashboard is pre-seeded with sample appointments.

```bash
npm run build   # production build (also type-checks)
npm run lint    # eslint
```

---

## What's built

| Route | What it is |
|-------|------------|
| `/` | Landing page — hero, meet-the-stylist, service menu, policies, prep notes, hours, payments, CTA |
| `/book` | 3-step booking flow: pick style → date & time → review → deposit |
| `/login`, `/signup` | Client authentication |
| `/dashboard` | Client's appointments (upcoming + history), deposit status, pay-deposit button |
| `/checkout/mock` | Stand-in for Stripe Checkout while no Stripe key is set |
| `/api/checkout` | Creates a deposit checkout session (mock or real Stripe) |
| `/api/notify` | Sends an appointment SMS through the SMS seam |

Everything Liyah might edit lives in a few files:

- **`src/lib/brand.ts`** — business name, contact, hours, policies, deposit amount.
- **`src/lib/services.ts`** — the service menu (names, prices, durations).
  ⚠️ Prices are **placeholders** — the pitch deck had no price list.

---

## The seams (how to go live)

Copy `.env.example` → `.env.local` and fill in one section at a time.

### 1. Supabase — auth + database
Today auth and appointments live in the browser (localStorage) via a mock
backend that implements the same interface Supabase will.

1. `npm i @supabase/supabase-js @supabase/ssr`
2. Create a Supabase project; run **`src/lib/supabase/schema.sql`** in the SQL editor.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Implement `supabaseBackend` (same `Backend` interface as `src/lib/backend/mock.ts`)
   and return it from `src/lib/backend/index.ts`. Uncomment the client in
   `src/lib/supabase/client.ts`.

### 2. Stripe — deposits
Today deposits use the in-app mock checkout at `/checkout/mock`.

1. `npm i stripe`
2. Set `STRIPE_SECRET_KEY` (and `NEXT_PUBLIC_SITE_URL`).
3. Uncomment the live block in **`src/lib/stripe/index.ts`**.
4. (Recommended) add a webhook route to confirm deposits server-side.

### 3. SMS — appointment texts (Twilio recommended)
Today texts are logged to the server console (check your terminal).

1. Create a Twilio account (trial credit to start; pay-as-you-go ≈ $0.008/text).
2. Set `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`.
3. Texts now send for real — no code change.

Switching vendors (Vonage, Plivo, TextGrid) means writing one `send()` function
in **`src/lib/sms/provider.ts`**. The rest of the app never knows.

---

## Deploying to Vercel

Push to a Git repo, import into Vercel, add any env vars you've configured, and
deploy. With no env vars, it deploys in full mock mode — great for sharing the
POC. **Note:** the mock backend uses browser localStorage, so data is per-device
and not shared — that's expected until Supabase is wired.

---

## Architecture at a glance

```
src/
  app/            routes (landing, book, login, signup, dashboard, checkout, api)
  components/     Nav, Footer, auth provider, UI kit, brand mascot/logo
  lib/
    brand.ts      ← business facts (edit me)
    services.ts   ← service menu (edit me)
    backend/      auth + data seam (mock now, Supabase later)
    stripe/       deposit checkout seam
    sms/          provider-agnostic SMS seam
    supabase/     schema.sql + guarded client
```
