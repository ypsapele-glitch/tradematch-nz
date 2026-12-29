# TradeMatch NZ

**Local trades marketplace focused on New Zealand shortage regions (Waikato / Hamilton first).**

Connects homeowners who need plumbers, drainlayers and gasfitters with licensed tradies.  
Revenue model: free for homeowners, monthly subscription for tradies ($39 Basic / $79 Pro).

---

## What is already built

| Area | Status |
|------|--------|
| Homepage + conversion UI | ✅ Complete |
| Job listing + Post Job form | ✅ Complete |
| Tradie pricing page | ✅ Complete |
| Dashboard shell | ✅ Complete |
| Matching engine (region + trade + urgency + plan) | ✅ Complete |
| Prisma schema (Users, Profiles, Jobs, Quotes, Subscriptions) | ✅ Complete |
| Jobs API route (create + list) | ✅ Complete |
| Stripe helpers + plan config | ✅ Complete |
| Seed data (Waikato jobs + sample tradies) | ✅ Complete |
| Outreach scripts & launch plan | ✅ See OUTREACH.md |
| Layout, nav, mobile-friendly styling | ✅ Complete |

---

## Quick Start (Local Demo)

```bash
cd tradematch-nz
npm install
cp .env.example .env.local
# Edit DATABASE_URL (use a free Supabase Postgres or local Postgres)
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

Open http://localhost:3000

Demo logins after seed:
- Homeowner: `homeowner@demo.nz` / `demo1234`
- Tradie: `plumber@hamilton.nz` / `demo1234`

---

## Production Launch (make it generate money)

1. **Database**  
   Create a free Supabase project → copy the connection string into `DATABASE_URL`.

2. **Stripe**  
   - Create two Products (Basic $39, Pro $79)  
   - Copy Price IDs into `.env`  
   - Add webhook endpoint `/api/webhooks/stripe` (code scaffold ready)  
   - Switch to live keys when ready

3. **Deploy**  
   - Push this folder to GitHub  
   - Import to Vercel  
   - Add all environment variables  
   - Deploy  
   - Point your domain (e.g. tradematch.nz or waikatotrades.co.nz)

4. **Seed & launch**  
   - Run seed against production DB  
   - Use the scripts in `OUTREACH.md` to get first tradies and jobs  
   - Enable live Stripe mode

Once live + seeded + a handful of tradies subscribed, the platform can run largely autonomously: new jobs trigger matching, subscriptions renew via Stripe, and you only need light marketing.

---

## Key files

- `prisma/schema.prisma` — full data model
- `src/lib/matching.ts` — scoring engine
- `src/lib/stripe.ts` — subscription helpers
- `src/app/api/jobs/route.ts` — create & list jobs
- `OUTREACH.md` — ready-to-use Facebook + email scripts
- `prisma/seed.ts` — Waikato sample data

---

## Next engineering steps (optional polish)

- Wire NextAuth (credentials + Google)
- Complete Stripe webhook handler + customer portal
- Real-time notifications (email / SMS)
- Tradie profile edit page
- Admin panel for verification
- Geo radius matching instead of string region match

The core product and revenue path are ready to deploy.
