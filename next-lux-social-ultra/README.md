# next-lux-social — Starter (MVP) — Enhanced

این نسخه شامل:
- Magic-link ورود واقعی (SendGrid) — API routes برای ارسال لینک و اعتبارسنجی
- آپلود رسانه به S3-compatible storage (Cloudflare R2) از طریق API سرور
- اسکریپت اجرای migrationها خودکار (scripts/run-migrations.js)

## متغیرهای محیطی مهم
پر کردن این متغیرها در Vercel ضروری است:

- `DATABASE_URL` → Vercel Postgres connection string
- `NEXTAUTH_URL` یا `APP_URL` → https://your-app.vercel.app
- `JWT_SECRET` → رشتهٔ قوی برای امضاء توکن‌ها
- `SENDGRID_API_KEY` → API Key از SendGrid
- `SENDGRID_FROM` → ایمیل فرستنده (مثلاً no-reply@yourdomain.com)
- `SESSION_COOKIE_NAME` → (اختیاری) نام کوکی جلسه، پیش‌فرض next_lux_session

برای آپلود به Cloudflare R2:
- `R2_ACCESS_KEY_ID`
- `R2_SECRET_ACCESS_KEY`
- `R2_BUCKET`
- `R2_ENDPOINT` → مثال: https://<account>.r2.cloudflarestorage.com
- `R2_PUBLIC_BASE` یا `R2_PUBLIC_ORIGIN` → برای ساخت URL قابل دسترس (یا استفاده از CDN)

## اجرا محلی
1. `cp .env.example .env.local` و مقادیر را پر کنید (SENDGRID_API_KEY, R2_* و غیره)
2. `npm install`
3. `npm run migrate` (اجرا اسکریپت migration روی DATABASE_URL)
4. `npm run dev`

## Deploy in Vercel notes
- ست کردن Environment variables در Vercel Project Settings.
- برای اجرای migrationها بعد از اولین دیپلوی می‌توانید در بخش "Deploy Hooks" یا از طریق CLI دستور `npm run migrate` را اجرا کنید. در آینده می‌توانیم migration runner را به CI/CD متصل کنیم.
