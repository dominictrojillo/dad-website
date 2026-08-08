/**
 * Shape and validation for a reservation request.
 *
 * Deliberately hand-written rather than pulling in a schema library: there is
 * one form on this site with seven fields, and the error messages need to sound
 * like a person wrote them, which generic validators are bad at.
 *
 * Validation lives here, outside the server action, so the rules are in one
 * place and can be unit tested without standing up a request.
 */

import { allDishes } from "@/content/menu";

export type InquiryFields = {
  name: string;
  phone: string;
  email: string;
  date: string;
  guests: string;
  dishes: string[];
  notes: string;
};

export type InquiryErrors = Partial<Record<keyof InquiryFields, string>>;

/**
 * Result of a submission, shared by the server action and the form.
 *
 * This lives here rather than beside the action because a "use server" module
 * may only export async functions — exporting the initial-state object from
 * there throws "A 'use server' file can only export async functions, found
 * object" at request time, which surfaces as a 500 with no message in a
 * production build.
 */
export type InquiryState = {
  status: "idle" | "success" | "error";
  errors?: InquiryErrors;
  /** Shown above the form when the whole submission failed. */
  message?: string;
  /**
   * What the visitor typed, echoed back on failure.
   *
   * React 19 resets a form automatically once its action resolves, so without
   * this every field empties the moment anything goes wrong — losing the whole
   * request at exactly the point we are asking someone to try again. The form
   * seeds its defaultValues from here.
   */
  values?: InquiryFields;
};

export const initialInquiryState: InquiryState = { status: "idle" };

/** Digits only, so "(410) 555-0142" and "4105550142" both pass. */
const digitsOf = (value: string) => value.replace(/\D/g, "");

/** Today at midnight, local time — used so "today" itself is not rejected. */
function startOfToday(): Date {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now;
}

export function parseInquiry(formData: FormData): InquiryFields {
  const text = (key: string) => (formData.get(key) as string | null)?.trim() ?? "";
  return {
    name: text("name"),
    phone: text("phone"),
    email: text("email"),
    date: text("date"),
    guests: text("guests"),
    dishes: formData.getAll("dishes").map(String),
    notes: text("notes"),
  };
}

export function validateInquiry(fields: InquiryFields): InquiryErrors {
  const errors: InquiryErrors = {};

  if (fields.name.length < 2) {
    errors.name = "Please tell us your name.";
  }

  const digits = digitsOf(fields.phone);
  if (!digits) {
    errors.phone = "A phone number is how Don will reply.";
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phone = "That does not look like a complete phone number.";
  }

  // Email is optional, but if given it should be usable.
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email)) {
    errors.email = "That email address looks incomplete.";
  }

  if (!fields.date) {
    errors.date = "Which date is the food for?";
  } else {
    const when = new Date(`${fields.date}T00:00:00`);
    if (Number.isNaN(when.getTime())) {
      errors.date = "That date could not be read.";
    } else if (when < startOfToday()) {
      errors.date = "That date has already passed.";
    }
  }

  const guests = Number(fields.guests);
  if (!fields.guests) {
    errors.guests = "Roughly how many people?";
  } else if (!Number.isFinite(guests) || guests < 1) {
    errors.guests = "Please enter a number of guests.";
  } else if (guests > 500) {
    errors.guests = "For more than 500, please call Don directly.";
  }

  // Unknown slugs mean a tampered or stale form; drop the request rather than
  // emailing Don a dish that does not exist.
  const known = new Set(allDishes.map((dish) => dish.slug));
  if (fields.dishes.some((slug) => !known.has(slug))) {
    errors.dishes = "One of those dishes is no longer on the menu.";
  }

  if (fields.notes.length > 2000) {
    errors.notes = "Please keep notes under 2000 characters.";
  }

  return errors;
}

/** Turns dish slugs back into names for the notification email. */
export function dishNames(slugs: string[]): string[] {
  return slugs
    .map((slug) => allDishes.find((dish) => dish.slug === slug)?.name)
    .filter((name): name is string => Boolean(name));
}
