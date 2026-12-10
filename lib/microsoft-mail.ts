import nodemailer from "nodemailer";

type SendMailInput = {
  to: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
};

const OVERALL_TIMEOUT_MS = 18_000;
const ATTEMPT_TIMEOUT_MS = 8_000;

function parseRecipients(to: string) {
  return to
    .split(/[,;]/)
    .map((value) => value.trim())
    .filter(Boolean);
}

function cleanEnv(value: string | undefined) {
  return value?.trim().replace(/^['"]+|['"]+$/g, "").trim() ?? "";
}

function smtpCredentials() {
  const user = cleanEnv(process.env.MICROSOFT_SMTP_USER);
  const pass = cleanEnv(process.env.MICROSOFT_SMTP_PASSWORD);
  if (!user || !pass) {
    throw new Error("Microsoft SMTP is not configured.");
  }
  return { user, pass };
}

async function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function isAuthFailure(message: string) {
  return /535|5\.7\.139|5\.7\.57|invalid login|authentication unsuccessful|login failed/i.test(
    message
  );
}

async function sendViaSmtp(input: SendMailInput) {
  const { user, pass } = smtpCredentials();
  const port = Number(process.env.MICROSOFT_SMTP_PORT ?? "587");
  const from = process.env.MICROSOFT_FROM_EMAIL?.trim() || user;
  const hosts = [
    ...new Set(
      [
        process.env.MICROSOFT_SMTP_HOST,
        "smtp.office365.com",
        "smtp-mail.outlook.com",
      ].filter(Boolean) as string[]
    ),
  ];

  const errors: string[] = [];
  for (const host of hosts) {
    try {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        requireTLS: port === 587,
        auth: { user, pass },
        connectionTimeout: 6000,
        greetingTimeout: 6000,
        socketTimeout: 8000,
        tls: { minVersion: "TLSv1.2" },
      });

      await transporter.sendMail({
        from,
        to: input.to,
        replyTo: input.replyTo,
        subject: input.subject,
        html: input.html,
        text: input.text,
      });
      return;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`SMTP AUTH failed for ${user} via ${host}:`, message);
      errors.push(`${host}: ${message}`);
      if (isAuthFailure(message)) {
        throw new Error(errors.join(" | "));
      }
    }
  }

  throw new Error(errors.join(" | "));
}

async function sendViaFormSubmit(input: SendMailInput) {
  const [primary, ...cc] = parseRecipients(input.to);
  if (!primary) {
    throw new Error("No recipient for FormSubmit.");
  }

  const payload: Record<string, string> = {
    _subject: input.subject,
    _replyto: input.replyTo,
    _template: "table",
    _captcha: "false",
    name: "1311 Events website",
    email: input.replyTo,
    message: input.text,
  };
  if (cc.length) {
    payload._cc = cc.join(",");
  }

  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(primary)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  const body = (await response.json().catch(() => ({}))) as {
    success?: boolean | string;
    message?: string;
  };
  const ok = response.ok && (body.success === true || body.success === "true");
  if (!ok) {
    throw new Error(body.message || `FormSubmit failed (${response.status})`);
  }
}

async function sendViaResend(input: SendMailInput) {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) {
    throw new Error("RESEND_API_KEY is not set.");
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    process.env.RESEND_FROM?.trim() ||
    "1311 Events <onboarding@resend.dev>";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: parseRecipients(input.to),
      reply_to: input.replyTo,
      subject: input.subject,
      html: input.html,
      text: input.text,
    }),
    cache: "no-store",
  });
  const body = (await response.json().catch(() => ({}))) as { message?: string; id?: string };
  if (!response.ok) {
    throw new Error(body.message || `Resend failed (${response.status})`);
  }
}

export async function sendMicrosoftMail(input: SendMailInput) {
  const hasMicrosoftLogin = Boolean(
    cleanEnv(process.env.MICROSOFT_SMTP_USER) && cleanEnv(process.env.MICROSOFT_SMTP_PASSWORD)
  );
  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());

  const errors: string[] = [];
  const attempts: Array<[string, () => Promise<void>]> = [];

  // Resend over HTTPS is the reliable production path on Railway.
  if (hasResend) {
    attempts.push(["resend", () => sendViaResend(input)]);
  }

  // Sign in as MICROSOFT_SMTP_USER (admin@) and deliver to CONTACT_RECIPIENT (info@).
  const enableSmtp = /^(1|true|yes)$/i.test(process.env.ENABLE_MICROSOFT_SMTP?.trim() ?? "");
  if (hasMicrosoftLogin && enableSmtp) {
    attempts.push(["smtp", () => sendViaSmtp(input)]);
  }

  // Lightweight HTTPS fallback (needs prior FormSubmit activation for the inbox).
  attempts.push(["formsubmit", () => sendViaFormSubmit(input)]);

  if (!hasResend && !hasMicrosoftLogin) {
    console.warn(
      "Contact mail: no RESEND_API_KEY or MICROSOFT_SMTP_* set — trying FormSubmit only."
    );
  }

  const run = async () => {
    for (const [name, send] of attempts) {
      try {
        await withTimeout(send(), ATTEMPT_TIMEOUT_MS, name);
        console.info(`Contact mail sent via ${name}`);
        return;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        errors.push(`${name}: ${message}`);
        console.error(`Contact mail ${name} failed:`, message);
      }
    }
    throw new Error(errors.join(" | "));
  };

  try {
    await withTimeout(run(), OVERALL_TIMEOUT_MS, "mail send");
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (errors.length && !/ \| /.test(message)) {
      throw new Error(`${errors.join(" | ")} | ${message}`);
    }
    throw error instanceof Error ? error : new Error(message);
  }
}

export function publicMailError(error: unknown) {
  const raw = error instanceof Error ? error.message : String(error);
  if (/RESEND_API_KEY is not set/i.test(raw) && /formsubmit/i.test(raw)) {
    return "Email delivery is not configured. Add RESEND_API_KEY in Railway (Variables), then redeploy.";
  }
  if (/smtp_auth_disabled|SmtpClientAuthentication is disabled/i.test(raw)) {
    return "Microsoft 365 has Authenticated SMTP turned off for this tenant. In admin.microsoft.com: Settings → Org settings → Mail, allow SMTP AUTH, then for admin@1311events.com turn on Authenticated SMTP under Mail → Manage email apps.";
  }
  if (/535|5\.7\.139|5\.7\.57|invalid login|authentication unsuccessful/i.test(raw)) {
    return "Mailbox login failed. Use an app password for admin@ if 2FA is on, and confirm Authenticated SMTP is enabled for the mailbox.";
  }
  if (/confirm|activation|make sure you confirm|open this page through a web server/i.test(raw)) {
    return "Check info@1311events.com (and spam) for a FormSubmit confirmation email, click the link, then submit again — or add RESEND_API_KEY in Railway.";
  }
  if (/resend/i.test(raw) && /api key|invalid|forbidden|401|403|not verified|domain/i.test(raw)) {
    return "Resend rejected the send. Check RESEND_API_KEY and that RESEND_FROM_EMAIL uses a verified domain in Resend.";
  }
  if (/timed out|timeout|etimedout|econnrefused|enotfound/i.test(raw)) {
    return "Email providers timed out. Try again, or set RESEND_API_KEY in Railway for reliable delivery.";
  }
  return "Unable to send your message. Please try again or email info@1311events.com directly.";
}
