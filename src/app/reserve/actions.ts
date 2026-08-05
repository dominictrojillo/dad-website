"use server";

import { headers } from "next/headers";

import { site } from "@/content/site";
import { sendInquiryEmail } from "@/lib/email";
import {
  dishNames,
  parseInquiry,
  validateInquiry,
  type InquiryState,
} from "@/lib/inquiry";

// Note: this module may export nothing but async functions. InquiryState and
// initialInquiryState therefore live in lib/inquiry.ts — see the comment there.

/**
 * Best-effort rate limit.
 *
 * In-memory, so it resets on cold start and is not shared between serverless
 * instances. That is a real limitation and it is fine here: this is a small
 * local business, the honeypot catches ordinary bots, and the worst case is a
 * handful of duplicate emails rather than anything destructive. If it ever
 * becomes a problem the fix is Upstash or Vercel KV, not a bigger Map.
 */
const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };
const recentSubmissions = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const hits = (recentSubmissions.get(key) ?? []).filter(
    (at) => now - at < RATE_LIMIT.windowMs,
  );
  hits.push(now);
  recentSubmissions.set(key, hits);
  return hits.length > RATE_LIMIT.max;
}

export async function submitInquiry(
  _previous: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  // Honeypot. A real person never sees this field, so anything in it is a bot.
  // Report success rather than an error — telling a scraper it was caught just
  // teaches whoever wrote it to fix the bot.
  if (formData.get("company")) {
    return { status: "success" };
  }

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: `That is a lot of requests at once. Please text Don at ${site.contact.phoneDisplay}.`,
    };
  }

  const fields = parseInquiry(formData);
  const errors = validateInquiry(fields);

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values: fields };
  }

  const chosen = dishNames(fields.dishes);
  const body = [
    `From:    ${fields.name}`,
    `Phone:   ${fields.phone}`,
    fields.email ? `Email:   ${fields.email}` : null,
    "",
    `Date:    ${fields.date}`,
    `Guests:  ${fields.guests}`,
    "",
    chosen.length ? `Interested in:\n  - ${chosen.join("\n  - ")}` : "No dishes selected.",
    "",
    fields.notes ? `Notes:\n${fields.notes}` : null,
    "",
    "—",
    `Sent from ${site.url}`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const sent = await sendInquiryEmail({
    subject: `Reservation request — ${fields.name}, ${fields.date} (${fields.guests} guests)`,
    text: body,
    replyTo: fields.email || undefined,
  });

  if (!sent.ok) {
    // Never claim success we cannot back up — the request would simply vanish.
    return {
      status: "error",
      message: `Something went wrong sending this. Please text Don directly at ${site.contact.phoneDisplay} and he will get straight back to you.`,
      values: fields,
    };
  }

  return { status: "success" };
}
