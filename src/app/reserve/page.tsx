import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/PageHeader";
import { ReserveForm } from "@/components/sections/ReserveForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Reserve a date",
  description:
    `Request whole lechon, lechon belly, or trays for your event in ` +
    `${site.location.serviceArea}. Tell Don the date and headcount and he will ` +
    `come back with a quote.`,
};

export default function ReservePage() {
  return (
    <>
      <PageHeader
        eyebrow="Reserve a date"
        title={
          <>
            Tell him the date.
            <br />
            <span className="italic text-ember">He&rsquo;ll do the rest.</span>
          </>
        }
        intro="No payment here — this just starts the conversation. Don confirms the menu and the price with you before anything goes on the fire."
      />

      <section className="relative grain bg-cream text-cacao section-y">
        <div className="shell">
          <ReserveForm />
        </div>
      </section>
    </>
  );
}
