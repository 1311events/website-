# 1311 Events

Next.js site for [1311events.com](https://www.1311events.com). Hosted on Railway.

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact / rental inquiry email

The contact form (including cart → quote) POSTs to `/api/contact`. Delivery order:

1. **Resend** (recommended) — HTTPS, reliable on Railway
2. **FormSubmit** — HTTPS fallback (inbox must confirm once)
3. **Microsoft SMTP** — optional legacy; often fails or hangs on Railway

Copy `.env.example` and set:

```env
RESEND_API_KEY=re_xxxxxxxx
RESEND_FROM_EMAIL=1311 Events <inquiries@your-verified-domain.com>
CONTACT_RECIPIENT=info@1311events.com
```

`RESEND_FROM_EMAIL` must use a domain verified in [Resend → Domains](https://resend.com/domains). Sending **to** `info@1311events.com` does not require that domain to be verified — only the From address does.

On Railway: open the 1311 service → **Variables** → set the keys above → wait for redeploy.

Optional Microsoft vars (`MICROSOFT_SMTP_USER` / `MICROSOFT_SMTP_PASSWORD`) are not required when Resend is configured.
