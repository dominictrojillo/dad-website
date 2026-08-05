import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { contactLinks, site } from "@/content/site";

/**
 * Full-bleed hero.
 *
 * The photograph is Don standing beside a whole lechon he has just pulled off
 * the fire — the founder and the signature product in one frame. It is the most
 * persuasive asset this business owns, so it gets the whole screen.
 *
 * The source is portrait (3024x4032) with the subject band — smoker, pig, Don —
 * in the lower 40% and open sky above. That drives two different treatments:
 *
 *   Desktop cropping a portrait to 16:9 keeps less than half the height, so the
 *           frame is pushed down onto the subject band and the scrim runs
 *           left-to-right. The copy lands over the smoker's matte black body,
 *           which is already dark, and Don stays clear on the right.
 *   Phone   a phone is *narrower* than the source, so object-cover shows the
 *           full height and vertical object-position does nothing — the subject
 *           band ends up exactly where the text is. That needs a real crop, not
 *           a position tweak, so hero-mobile.jpg is framed on Don: his face sits
 *           in the upper third and his black apron becomes the bed for the copy.
 *
 * Both files are rendered and toggled with CSS, so each `sizes` hint declares
 * the image is ~1vw wide at the breakpoint where it is hidden. That matters more
 * than it looks: Next builds its srcset by filtering candidates against the
 * *smallest* vw value in the string, so a "1px" fallback still floors the srcset
 * at 640w and quietly downloads a second full-size hero. "1vw" opens up the
 * 16-32w candidates, and the hidden image costs about a kilobyte.
 */
export function Hero() {
  const alt = `${site.owner.name} beside a whole lechon roasting on the spit`;

  return (
    <section className="relative isolate grain flex min-h-[100svh] items-end overflow-hidden md:items-center">
      <Image
        src="/images/hero-mobile.jpg"
        alt={alt}
        fill
        priority
        sizes="(min-width: 768px) 1vw, 100vw"
        quality={82}
        className="-z-20 object-cover object-center md:hidden"
      />
      <Image
        src="/images/hero.jpg"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="(min-width: 768px) 100vw, 1vw"
        quality={82}
        className="-z-20 hidden object-cover object-[50%_76%] md:block"
      />

      {/* Vertical scrim — phones */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-char via-char/85 to-char/25 md:hidden"
      />

      {/* Horizontal scrim — desktop. Seats the copy on the left. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-char via-char/80 to-char/5 md:block"
      />

      {/* Keeps the fixed header legible over a bright sky. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-char/80 to-transparent"
      />

      <div className="shell relative pb-28 pt-40 md:py-28">
        <div className="max-w-xl">
          <p className="eyebrow text-ember">
            {site.location.city} · {site.location.state}
          </p>

          <h1 className="mt-6 text-display font-display">
            Filipino home cooking,
            <br />
            <span className="italic text-ember">cooked over fire.</span>
          </h1>

          <p className="mt-7 max-w-lg text-lead text-cream/80">
            Whole roast lechon, hand-rolled lumpia, and dishes {site.owner.name}{" "}
            has been cooking since he was a boy in Nueva Ecija — for your table,
            your party, your celebration.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href={contactLinks.sms}>Text to order</Button>
            <Button href={contactLinks.tel} variant="outline">
              {site.contact.phoneDisplay}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
