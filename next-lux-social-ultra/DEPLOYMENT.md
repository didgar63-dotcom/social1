# Deploying to Vercel — Enhanced

1. Set up Vercel Project and link GitHub repo.
2. Create Vercel Postgres and set `DATABASE_URL`.
3. Add SendGrid: set `SENDGRID_API_KEY` and `SENDGRID_FROM`.
4. Add Cloudflare R2 credentials: `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_ENDPOINT`, and optionally `R2_PUBLIC_ORIGIN`.
5. Environment Variables to set in Vercel Project Settings:
   - DATABASE_URL
   - NEXTAUTH_URL (or APP_URL)
   - JWT_SECRET
   - SENDGRID_API_KEY
   - SENDGRID_FROM
   - R2_ACCESS_KEY_ID
   - R2_SECRET_ACCESS_KEY
   - R2_BUCKET
   - R2_ENDPOINT
6. Deploy. After the first deploy, run `npm run migrate` (via Vercel CLI or a one-off job) to create tables.
7. Verify email sending by requesting a magic link (signup page) and completing the flow.
