import { NextResponse } from "next/server";
import { z } from "zod";
import { getResendClient } from "@/lib/email/resend-client";
import { buildTestEmailHtml } from "@/lib/email/test-email-template";
import { checkRateLimit } from "@/lib/email/rate-limit";

export const runtime = "nodejs";

const requestSchema = z.object({
  recipientEmail: z.string().email(),
  signatureHtml: z.string().min(1).max(51200),
});

export async function POST(req: Request) {
  const resend = getResendClient();
  if (!resend) {
    return NextResponse.json(
      { error: "Email service not configured" },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { recipientEmail, signatureHtml } = parsed.data;

  // Rate limit by recipient email
  const limit = checkRateLimit(recipientEmail, 3);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded", remaining: 0, resetAt: limit.resetAt },
      { status: 429 }
    );
  }

  try {
    const { data, error } = await resend.emails.send({
      from: "SigCraft <onboarding@resend.dev>",
      to: [recipientEmail],
      subject: "Test: Your SigCraft Email Signature",
      html: buildTestEmailHtml(signatureHtml),
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      messageId: data?.id,
      remaining: limit.remaining,
    });
  } catch (err) {
    console.error("Failed to send test email:", err);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
