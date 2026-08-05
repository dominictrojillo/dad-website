import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { contactLinks, site } from "@/content/site";

/**
 * The last thing on the page.
 *
 * Kept deliberately bare — no photograph, no third option, nothing to weigh up.
 * By this point the visitor has either decided or they have not, and the only
 * useful thing left to do is make contact take one tap.
 */
export function ClosingCTA() {
  return (
    <section className="relative grain overflow-hidden bg-char section-y">
      {/* A single warm bloom behind the type, so the section reads as the end of
          the page rather than another band of flat black. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/8 blur-[120px]"
      />

      <div className="shell relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-h1 font-display">
            Tell him what you&rsquo;re celebrating.
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <p className="mx-auto mt-7 max-w-xl text-lead text-cream/70">
            {site.location.serviceArea}. Text is fastest — he cooks most of the
            day, so a message will always reach him.
          </p>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-11 flex flex-wrap justify-center gap-4">
            <Button href={contactLinks.sms}>Text {site.contact.phoneDisplay}</Button>
            <Button href={contactLinks.email} variant="outline">
              Send an email
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
