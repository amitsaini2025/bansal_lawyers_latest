# Bansal Lawyers website

Public website for Bansal Lawyers, a Melbourne law firm at Level 8, 278 Collins Street. The live site is [https://www.bansallawyers.com.au](https://www.bansallawyers.com.au).

This is a Next.js App Router application. Pages are mostly server-rendered. Client components handle navigation, forms, booking, and the site chat.

## Requirements

- Node.js 22.6 or later (22 LTS recommended). Next.js needs Node 20.9+; `npm test` uses `--experimental-strip-types`.
- npm
- MySQL, using the existing `bansal_lawyers` schema from the previous site
- SMTP for staff sign-in codes, enquiry notices, and booking emails

Use npm. The framework’s installed documentation is in `node_modules/next/dist/docs/`. Route error boundaries in this version use `retry`.

## Local setup

```sh
npm ci
copy .env.example .env.local
npm run dev
```

On macOS or Linux, use `cp` instead of `copy`. Fill `.env.local` before testing contact, booking, admin, or content ingest. The app reads server secrets at runtime. Do not prefix those variables with `NEXT_PUBLIC_`, and do not commit `.env.local`.

The public site can render without MySQL. Contact storage, booking, admin, published database posts, and success stories need a working database connection.

## Scripts

```sh
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

`npm test` runs the Node test files in `tests/`.

## Environment

`.env.example` is the source of truth for configuration. The main groups are:

| Area | Variables | Role |
| --- | --- | --- |
| Site | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CLARITY_PROJECT_ID` | Canonical URL and optional Microsoft Clarity |
| Database | `MYSQL_*` or `DATABASE_URL` | Shared CRM schema (`contacts`, `appointments`, `blogs`, `recent_cases`, `admins`, and related tables) |
| Mail | `SMTP_*`, `NOTIFICATION_RECEIVER_EMAIL` | Firm inbox, staff login codes, booking mail |
| Contact | `CONTACT_FORM_WEBHOOK_URL`, `CONTACT_FORM_WEBHOOK_TOKEN` | Optional extra HTTPS receiver |
| CRM | `CRM_LEAD_POST_URL`, `CRM_BOOKING_POST_URL`, `CRM_*` | Best-effort lead and booking sync. Leave the post URLs empty to skip CRM calls |
| Turnstile | `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Booking and contact checks. Local development uses Cloudflare’s always-pass test keys unless `TURNSTILE_USE_PRODUCTION_KEYS=true` |
| Admin | `ADMIN_SESSION_SECRET`, `ADMIN_OTP_EMAIL`, `CONTENT_WRITER_EMAILS` | Session signing and staff roles |
| Stripe | `STRIPE_KEY`, `STRIPE_SECRET`, `STRIPE_WEBHOOK_SECRET`, `BOOKING_ONLINE_PAYMENT` | Paid consultations |
| Chat | `GEMINI_API_KEY` or `OPENAI_API_KEY` | Optional model. Guided booking still works without a key |
| Ingest | `BLOG_INGEST_SECRET` | Bearer token for blog and success-story ingest |
| Health | `HEALTH_ALLOWED_IPS` | Optional comma-separated IPs that may see detailed `/api/health` output |

Set the same server variables on the production host, then restart the app.

## Public site

Main routes:

- `/` home
- `/about`, `/about/ajay-bansal`, `/about/michael-saleh`
- Practice areas under `/immigration-lawyers-melbourne`, `/family-lawyers-melbourne`, `/criminal-lawyers-melbourne`, `/commercial-lawyers-melbourne`, `/property-lawyers-melbourne`, `/civil-lawyers-melbourne`, and `/wills-lawyers-melbourne`
- Location pages such as `/indian-lawyers-melbourne` and `/indian-lawyers-tarneit`
- `/success-stories` and `/success-stories/[slug]`
- `/blog` and `/blog/[slug]`
- `/contact`
- `/book-an-appointment`
- `/legal/privacy`, `/legal/terms`, `/legal/disclaimer`

`app/sitemap.ts` and `app/robots.ts` publish the sitemap and crawler rules. `public/llms.txt` and `public/llms-full.txt` are the AI knowledge files. `next.config.mjs` redirects the apex host to `www`, old Laravel URLs, `/recent-cases` to `/success-stories`, and built-in blog slugs from `/slug` to `/blog/slug`.

`app/globals.css` holds the site styles, including navigation repairs and scoped page refinements, so public pages load one combined stylesheet. `components/layout/MainContent.tsx` leaves blog, legal-policy, success-story listing, and case-detail pages on the deferred presentation. Public pages also load the booking chat widget.

## Contact enquiries

`POST /api/contact` accepts JSON from the contact form. A valid enquiry is:

1. Checked for Turnstile when keys are set
2. Saved to the MySQL `contacts` table when the database is available
3. Emailed to `NOTIFICATION_RECEIVER_EMAIL` after the response
4. Synced to the CRM when `CRM_LEAD_POST_URL` is set
5. Forwarded to `CONTACT_FORM_WEBHOOK_URL` when that HTTPS URL is set

The endpoint limits each IP to 10 requests a minute in the current process, validates fields, requires consent, and uses a honeypot. Marketing pitches that match the spam rules receive a success response and are not stored, emailed, or synced. Configure distributed rate limiting at the host before launch; the in-memory limit is not shared across instances.

The client acknowledgement email is currently disabled. Test inbox delivery and failure states in staging with real SMTP settings.

## Booking

`/book-an-appointment` loads services, prices, and matter types from MySQL at request time. Clients can book a free 10-minute consult or a paid 30- or 60-minute consult, in person, by phone, or by video. Availability uses the firm’s Melbourne calendar, existing appointments, blocks set in admin, and optional CRM busy slots from `CRM_DISABLED_TIME_SLOTS_URL`.

Paid bookings use Stripe Checkout when `STRIPE_SECRET` is set and `BOOKING_ONLINE_PAYMENT` is not turned off. `NEXT_PUBLIC_SITE_URL` must be the public site URL, because Stripe returns clients there. Point the Stripe webhook at `{NEXT_PUBLIC_SITE_URL}/api/booking/stripe-webhook` and subscribe to `checkout.session.completed`, `checkout.session.async_payment_succeeded`, and `checkout.session.expired`.

Confirmed bookings are stored in `appointments`, emailed, and synced to the CRM when `CRM_BOOKING_POST_URL` is set. CRM failures are logged and do not fail the booking.

Related routes: `/api/booking/config`, `/api/booking/slots`, `/api/booking/promo`, `/api/booking/create`, `/api/booking/cancel-payment`.

## Site chat

The chat widget on public pages answers prepared questions and can book against the live calendar. `POST /api/chat/booking` handles chat turns and booking confirmation. A Gemini key is used when set; otherwise an OpenAI key is used. With neither key, guided booking still works.

## Blog and success stories

Built-in articles live as `app/blog/<slug>/page.tsx` plus `lib/blog-data.ts`. Built-in cases live in `lib/cases/static.ts`. New posts and stories are MySQL rows:

- Blog posts: `blogs`, shown on `/blog` when published
- Success stories: `recent_cases`, shown on `/success-stories` when published

Staff edit these in admin. Photos uploaded from admin are stored under `storage/blog-photos` and served from `/media/blog/…`.

Grok or another bot can create, update, and delete database rows through the ingest APIs. Both use `Authorization: Bearer <BLOG_INGEST_SECRET>`. Leave the secret blank to disable the endpoints.

- Blog: [docs/grok-blog-ingest.md](docs/grok-blog-ingest.md) — `POST /api/blog/ingest`, `PATCH`/`DELETE /api/blog/ingest/{id-or-slug}`
- Success stories: [docs/grok-case-ingest.md](docs/grok-case-ingest.md) — `POST /api/success-stories/ingest`, `PATCH`/`DELETE /api/success-stories/ingest/{id-or-slug}`

Drafts stay in admin until someone publishes them. Prefer `"status": "draft"` so a staff member can review the post first.

## Staff admin

`/admin` redirects to login or the signed-in home page. Sign-in is email plus a six-digit code that expires in 10 minutes. The session cookie lasts 12 hours.

- `ADMIN_OTP_EMAIL` is the full admin. That role can open the dashboard, appointments, calendar, booking blocks, blog categories, blogs, success stories, contacts, and server health.
- `CONTENT_WRITER_EMAILS` is a comma-separated list of content writers. Writers can manage blogs and success stories only.

`ADMIN_SESSION_SECRET` must be a long random value in production. Restart the app after changing staff emails. Contact export is `/admin/contacts/export`.

## Health

Public `GET /api/health` returns `{"status":"ok"}`. Detailed database, mail, memory, and uptime output is shown on `/admin/health` for a signed-in admin. The same details are returned from `/api/health` only when the caller IP is listed in `HEALTH_ALLOWED_IPS`. `?init=true` verifies the MySQL connection; it does not create tables.

## Security headers

Responses set content-type, referrer, permissions, framing, and opener restrictions. The content security policy allows this site plus Google Tag Manager, Google Ads, Microsoft Clarity, Cloudflare Turnstile, and Stripe Checkout, with `'unsafe-inline'` so existing Next.js and GTM snippets keep working. Review the policy in `next.config.mjs` before adding other third-party scripts.

## Before release

- Set production secrets on the host, including MySQL, SMTP, `ADMIN_SESSION_SECRET`, Turnstile, Stripe, and CRM URLs
- Confirm Stripe webhook delivery and a paid booking end to end
- Confirm contact enquiries reach MySQL and the firm inbox
- Confirm admin login codes arrive by email
- Check mobile navigation at 320/375/390/430/768px and desktop navigation at 1024/1280px
- Check form success and failure states, booking payment complete/cancelled pages, and published blog and success-story URLs
- Use a production preview for performance checks and validate Safari/iOS on real devices
