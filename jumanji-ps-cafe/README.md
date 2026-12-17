# Jumanji PlayStation & Cafe

Production booking platform for a PlayStation gaming café — live room
availability, bilingual (Arabic/English) UI, and an admin dashboard with
revenue statistics.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · shadcn/ui ·
Supabase (Postgres, Auth, RLS) · Framer Motion · next-intl

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in your Supabase project keys (already done if you received this zip pre-configured)
npm run dev
```

### Setting up the Supabase backend

1. **Run the migrations**, in order, against your project (Supabase Dashboard → SQL Editor, paste and run each file, or `supabase db push` if you have the CLI linked):
   - `supabase/migrations/0001_init.sql` — tables, enums, RLS policies
   - `supabase/migrations/0002_public_availability.sql` — public read access to slot times only (not booking identities)
   - `supabase/migrations/0003_enable_realtime.sql` — turns on live availability updates
   - `supabase/migrations/0004_rooms_unique_name.sql` — backs the seed upserts
2. **Seed the three rooms** — either run `supabase/seed.sql` in the SQL Editor, or from your machine:
   ```bash
   npm run db:seed
   ```
3. **Wire up email templates** (Authentication → Email Templates in the dashboard): point the confirmation and recovery links at `/auth/confirm?token_hash={{ .TokenHash }}&type={{ .Type }}` so `app/auth/confirm/route.ts` can verify them.
4. **Promote your own account to admin** once you've signed up through the app:
   ```sql
   update profiles set role = 'admin' where id = '<your-auth-user-uuid>';
   ```

### Backend API surface

| Concern | Where |
|---|---|
| Booking creation, cancellation, history | `app/actions/bookings.ts` (`createBooking`, `cancelBooking`, `getMyBookings`) |
| Live availability | `app/api/availability/route.ts` + `hooks/use-room-availability.ts` (Supabase Realtime) |
| Sign up / in / out, password reset, profile | `lib/auth/actions.ts` |
| Current user / profile lookups | `lib/auth/queries.ts` |
| Room + booking reads (with seed fallback) | `lib/booking/queries.ts` |
| Service-role (RLS-bypassing) client | `lib/supabase/admin.ts` — server-only, for future admin tooling |


## Project structure

```
app/[locale]/        Localized routes (en / ar), RTL-aware
  layout.tsx          Fonts, metadata, NextIntlClientProvider
  page.tsx             Landing page
  booking/             Booking flow
  login/               Auth
  admin/               Dashboard
lib/supabase/         Browser, server, and middleware Supabase clients
messages/              en.json / ar.json translation catalogs
supabase/migrations/   SQL schema + RLS policies
types/database.ts      Hand-written DB types (source of truth pre-CLI)
```

## Brand tokens

Defined in `tailwind.config.ts`: deep navy surfaces, a red→yellow gradient
reserved for the wordmark and primary calls to action, and a cyan accent
used only for live/real-time states (e.g. room availability).

## Roadmap

- [x] Phase 1 — Project foundation, i18n, Supabase clients, schema
- [ ] Phase 2 — Landing page (hero, room showcase, brand system)
- [ ] Phase 3 — Booking system + live room availability
- [ ] Phase 4 — Authentication
- [ ] Phase 5 — Admin dashboard (room management, revenue stats, booking history)
- [ ] Phase 6 — SEO, performance, deployment polish
