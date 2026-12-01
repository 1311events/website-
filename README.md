# 1311 Events

Next.js site for [1311events.com](https://www.1311events.com).

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact / inquiry email (Microsoft only)

The rental and contact forms POST to `/api/contact`, which sends mail through the Microsoft mailbox (SMTP first, then optional Graph). **Resend is not used.**

Copy `.env.example` and set at least:

```env
MICROSOFT_SMTP_USER=info@1311events.com
MICROSOFT_SMTP_PASSWORD=your-microsoft-app-password
CONTACT_RECIPIENT=info@1311events.com
```

On Railway: open the 1311 service → **Variables** → set the same keys → redeploy. Remove any `RESEND_*` variables.

If MFA is enabled on the mailbox, use a Microsoft **app password**. In Microsoft 365 admin, enable **Authenticated SMTP** for `info@1311events.com`.
