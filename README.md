# GratuLink Landing — Admin + CSV Export + Stripe Checkout

Features:
- ✅ Basic Auth–protected **/admin** dashboard
- ✅ View latest leads (AJAX) + **Export CSV**
- ✅ **Stripe Checkout** (subscription) for $9.99/mo base plan
- ✅ reCAPTCHA v3, Postgres logging, Plausible, Mailchimp, SendGrid

## Quick start (Docker)
```bash
cp .env.example .env.local   # edit values
docker compose up --build
# open http://localhost:3000
# visit /admin  (browser will prompt for username/password)
```

## Stripe setup
1. Create a **Price** in Stripe (recurring monthly, $9.99) → copy PRICE_ID.
2. Set `STRIPE_SECRET_KEY` and `STRIPE_PRICE_ID` in `.env.local`.
3. Set `NEXT_PUBLIC_BASE_URL` (e.g., https://landing.yourdomain.com).

## Admin access
- Env vars: `ADMIN_USER`, `ADMIN_PASS`.
- Browser shows Basic Auth prompt for `/admin` and `/api/admin/*`.

## Export
- Button triggers download from `/api/admin/export` (CSV).

## Data model
- Table `leads(id, email, source_ip, user_agent, created_at)` auto-created.

Security tips:
- Use long random `ADMIN_PASS` in production.
- Put the site behind HTTPS (Cloudflare/NGINX).

