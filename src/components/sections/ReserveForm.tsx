"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { submitInquiry } from "@/app/reserve/actions";
import { menu } from "@/content/menu";
import { contactLinks, site } from "@/content/site";
import { initialInquiryState, type InquiryState } from "@/lib/inquiry";

const field =
  "w-full rounded-xl border border-cacao/25 bg-cream px-4 py-3 text-cacao " +
  "placeholder:text-cacao/40 transition-colors focus:border-ember-deep " +
  "focus:outline-none focus:ring-2 focus:ring-ember-deep/25";

function Label({
  htmlFor,
  children,
  optional,
}: {
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-char">
      {children}
      {optional && <span className="ml-2 font-normal text-cacao/70">optional</span>}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm text-sili">
      {message}
    </p>
  );
}

function SubmitButton() {
  // useFormStatus must be called from inside the <form>, which is why this is
  // its own component rather than a flag on the parent.
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-full bg-char px-8 py-4 font-medium text-cream transition-all duration-300 hover:bg-cacao disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send request"}
    </button>
  );
}

export function ReserveForm() {
  const [state, formAction] = useActionState<InquiryState, FormData>(
    submitInquiry,
    initialInquiryState,
  );

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-ember-deep/30 bg-cacao/5 p-8 sm:p-12">
        <h2 className="text-h2 font-display text-char">Request sent.</h2>
        <p className="mt-5 max-w-md text-lead text-cacao/80">
          Don will get back to you to confirm the menu and the price. If it is
          urgent, texting is always faster.
        </p>
        <a
          href={contactLinks.sms}
          className="mt-7 inline-flex rounded-full bg-char px-7 py-3.5 font-medium text-cream transition-colors hover:bg-cacao"
        >
          Text {site.contact.phoneDisplay}
        </a>
      </div>
    );
  }

  const errors = state.errors ?? {};
  // Seeded from the echoed-back submission so a failed attempt keeps what
  // was typed. `key` forces React to re-mount the inputs with the new
  // defaults after its automatic post-action form reset.
  const prior = state.values;

  return (
    <form
      key={state.status === "error" ? "retry" : "fresh"}
      action={formAction}
      noValidate
      className="max-w-2xl"
    >
      {state.message && (
        <p
          role="alert"
          className="mb-8 rounded-xl border border-sili/30 bg-sili/5 px-5 py-4 text-sm text-sili"
        >
          {state.message}
        </p>
      )}

      {/* Honeypot. Hidden from people, irresistible to bots. Not type=hidden,
          which bots skip — it has to look like a real field in the markup. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Your name</Label>
          <input
            id="name"
            name="name"
            defaultValue={prior?.name}
            type="text"
            required
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={field}
          />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div>
          <Label htmlFor="phone">Phone</Label>
          <input
            id="phone"
            name="phone"
            defaultValue={prior?.phone}
            type="tel"
            required
            autoComplete="tel"
            placeholder="(410) 555-0123"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={field}
          />
          <FieldError id="phone-error" message={errors.phone} />
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="email" optional>
            Email
          </Label>
          <input
            id="email"
            name="email"
            defaultValue={prior?.email}
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={field}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>

        <div>
          <Label htmlFor="date">Date of the event</Label>
          <input
            id="date"
            name="date"
            defaultValue={prior?.date}
            type="date"
            required
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "date-error" : "date-hint"}
            className={field}
          />
          <FieldError id="date-error" message={errors.date} />
          {!errors.date && (
            <p id="date-hint" className="mt-2 text-xs text-cacao/70">
              Lechon needs {site.leadTimes.lechon} notice.
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="guests">How many people</Label>
          <input
            id="guests"
            name="guests"
            defaultValue={prior?.guests}
            type="number"
            inputMode="numeric"
            min={1}
            max={500}
            required
            placeholder="40"
            aria-invalid={Boolean(errors.guests)}
            aria-describedby={errors.guests ? "guests-error" : undefined}
            className={field}
          />
          <FieldError id="guests-error" message={errors.guests} />
        </div>
      </div>

      <fieldset className="mt-10">
        <legend className="mb-2 text-sm font-medium text-char">
          What are you interested in?
          <span className="ml-2 font-normal text-cacao/70">optional</span>
        </legend>
        <p className="mb-5 text-sm text-cacao/75">
          Pick as many as you like, or leave it blank and describe it below.
        </p>

        <div className="space-y-6">
          {menu.map((category) => (
            <div key={category.slug}>
              <p className="eyebrow mb-3 text-ember-deep">{category.name}</p>
              <div className="flex flex-wrap gap-2">
                {category.dishes.map((dish) => (
                  // The checkbox is visually hidden but still focusable, so the
                  // chip highlights on keyboard focus as well as on selection.
                  <label
                    key={dish.slug}
                    className="cursor-pointer rounded-full border border-cacao/25 px-4 py-2 text-sm text-cacao transition-colors has-checked:border-char has-checked:bg-char has-checked:text-cream has-focus-visible:ring-2 has-focus-visible:ring-ember-deep/40"
                  >
                    <input
                      type="checkbox"
                      name="dishes"
                      value={dish.slug}
                      defaultChecked={prior?.dishes.includes(dish.slug)}
                      className="sr-only"
                    />
                    {dish.name}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
        <FieldError id="dishes-error" message={errors.dishes} />
      </fieldset>

      <div className="mt-10">
        <Label htmlFor="notes" optional>
          Anything else
        </Label>
        <textarea
          id="notes"
          name="notes"
          defaultValue={prior?.notes}
          rows={5}
          placeholder="What are you celebrating? Any allergies, pickup or delivery, timing…"
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={errors.notes ? "notes-error" : undefined}
          className={`${field} resize-y`}
        />
        <FieldError id="notes-error" message={errors.notes} />
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <SubmitButton />
        <p className="text-sm text-cacao/75">
          Or text him at{" "}
          <a href={contactLinks.sms} className="text-ember-deep underline underline-offset-4">
            {site.contact.phoneDisplay}
          </a>
        </p>
      </div>
    </form>
  );
}
