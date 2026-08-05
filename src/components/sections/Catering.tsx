import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

/**
 * How ordering actually works.
 *
 * This section exists because the single biggest reason someone does not order
 * from a home kitchen is not price or menu — it is not knowing how. Three steps
 * and a stated lead time removes almost all of that hesitation, and it sets
 * expectations Don can actually meet.
 */
const steps = [
  {
    n: "01",
    title: "Tell him the date",
    body:
      "Text or call with your date, roughly how many people, and what the " +
      "occasion is. No form to fill in unless you want one.",
  },
  {
    n: "02",
    title: "He plans the food",
    body:
      "Don works out quantities and sends back a quote. Whole lechon is priced " +
      "by size; trays are half or full pan.",
  },
  {
    n: "03",
    title: "Pick it up hot",
    body:
      `Collect it in ${site.location.city}, or ask about delivery for larger ` +
      "orders around the area.",
  },
];

export function Catering() {
  return (
    <section className="relative grain bg-cream text-cacao section-y">
      <div className="shell">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow text-ember-deep">Parties & catering</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 text-h2 font-display text-char">
              Birthdays, baptisms, graduations, Noche Buena.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 text-lead text-cacao/80">
              Don cooks for gatherings from a dozen people to a hundred. The pig
              goes on the fire before sunrise so it is ready when your guests are.
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <Reveal key={step.n} delay={Math.min(i * 90, 270)}>
              <li className="border-t border-cacao/20 pt-6">
                <span className="font-display text-sm text-ember-deep">{step.n}</span>
                <h3 className="mt-3 text-h3 font-display text-char">{step.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-cacao/75">
                  {step.body}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={140}>
          <div className="mt-14">
            <Button href="/reserve" variant="outlineDark">
              Reserve a date
            </Button>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-8 inline-flex flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl bg-cacao/8 px-7 py-5">
            <p className="text-sm text-cacao/85">
              <span className="font-medium text-char">Whole lechon</span> —{" "}
              {site.leadTimes.lechon} notice
            </p>
            <p className="text-sm text-cacao/85">
              <span className="font-medium text-char">Everything else</span> —{" "}
              {site.leadTimes.everythingElse} notice
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
