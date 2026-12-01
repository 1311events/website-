import { NextResponse } from "next/server";
import {
  buildContactEmailContent,
  isValidContactPayload,
} from "@/lib/contact-email";
import { sendMicrosoftMail, publicMailError } from "@/lib/microsoft-mail";

export const runtime = "nodejs";
export const maxDuration = 30;

const RECIPIENT = process.env.CONTACT_RECIPIENT ?? "info@1311events.com";
const CLIENT_SAFE_TIMEOUT_MS = 25_000;

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid request body.", 400);
  }

  if (!isValidContactPayload(body)) {
    return jsonError("Please complete all required fields.", 400);
  }

  const email = buildContactEmailContent(body);

  try {
    await Promise.race([
      sendMicrosoftMail({
        to: RECIPIENT,
        replyTo: body.email,
        subject: email.subject,
        html: email.html,
        text: email.text,
      }),
      new Promise<never>((_, reject) => {
        setTimeout(
          () => reject(new Error("Contact mail timed out after 25s")),
          CLIENT_SAFE_TIMEOUT_MS
        );
      }),
    ]);
  } catch (error) {
    console.error("Contact mail error:", error);
    return jsonError(publicMailError(error), 502);
  }

  return NextResponse.json({ success: true });
}
