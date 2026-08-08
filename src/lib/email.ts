/**
 * Sending the reservation notification.
 *
 * Talks to Resend's REST API with fetch rather than adding their SDK — it is
 * one POST, and a dependency that only wraps one endpoint is not worth the
 * install or the upgrade surface.
 *
 * Configuration (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY   required, from resend.com
 *   INQUIRY_TO       optional, defaults to the address in content/site.ts
 *   INQUIRY_FROM     optional, defaults to Resend's shared test sender
 *
 * Until a domain is verified, Resend only delivers from onboarding@resend.dev
 * and only to the address the Resend account was created with. Creating the
 * account with Don's own inbox therefore works immediately, no domain needed.
 */

import { site } from "@/content/site";

type SendArgs = {
  subject: string;
  text: string;
  /** Set so Don can hit reply and reach the customer directly. */
  replyTo?: string;
};

export type SendResult =
  | { ok: true }
  | { ok: false; reason: "unconfigured" | "failed"; detail?: string };

export async function sendInquiryEmail({
  subject,
  text,
  replyTo,
}: SendArgs): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    // Not an exception: a missing key is a deployment state, not a bug. The
    // caller turns this into a "text him instead" message so the visitor is
    // never told their request was received when it was not.
    console.warn("[inquiry] RESEND_API_KEY is not set; email not sent.");
    return { ok: false, reason: "unconfigured" };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.INQUIRY_FROM ?? "Don's Comedor <onboarding@resend.dev>",
        to: [process.env.INQUIRY_TO ?? site.contact.email],
        subject,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("[inquiry] Resend rejected the request:", response.status, detail);
      return { ok: false, reason: "failed", detail };
    }

    return { ok: true };
  } catch (error) {
    console.error("[inquiry] Could not reach Resend:", error);
    return { ok: false, reason: "failed" };
  }
}
