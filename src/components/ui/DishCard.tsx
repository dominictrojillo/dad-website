import Image from "next/image";

import { regionLabels, type Dish } from "@/content/menu";

/**
 * A single dish.
 *
 * The important behaviour is what happens when there is no photograph. Rather
 * than a grey box or a stock image of somebody else's food, the card falls back
 * to a typographic panel: the dish's initial set very large in Fraunces at low
 * opacity over a warm gradient, with the same grain as the rest of the site.
 *
 * That choice is doing real work. A stock photo would read as a promise the
 * kitchen has not made — customers would be ordering Don's lumpia having been
 * shown someone else's. The typographic panel reads as a deliberate design, sits
 * comfortably beside the real photographs, and makes it obvious at a glance
 * which dishes are still waiting for a shoot.
 *
 * To replace one, add `image` and `imageAlt` to the dish in content/menu.ts.
 */
export function DishCard({ dish }: { dish: Dish }) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-4/5 overflow-hidden rounded-2xl">
        {dish.image ? (
          <Image
            src={dish.image}
            alt={dish.imageAlt ?? dish.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 80vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-105"
          />
        ) : (
          <div className="grain absolute inset-0 bg-gradient-to-br from-cacao via-char-soft to-char">
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center font-display text-[8rem] italic leading-none text-cream/8 transition-transform duration-700 ease-[var(--ease-brand)] group-hover:scale-105"
            >
              {dish.name.charAt(0)}
            </span>
            <span className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-cream/10" />
          </div>
        )}

        {/* Badges overlay the image rather than sitting in the text column. In
            a row of cards, a label that only some dishes carry would push those
            headings down and break the shared baseline. */}
        {dish.comingSoon && (
          <span className="absolute left-4 top-4 rounded-full bg-char/80 px-3 py-1.5 text-[0.6875rem] font-medium uppercase tracking-wider text-ember backdrop-blur-sm">
            Coming soon
          </span>
        )}

        {dish.region && !dish.comingSoon && (
          <span className="eyebrow absolute left-4 top-4 rounded-full bg-char/70 px-3 py-1.5 text-ember backdrop-blur-sm">
            {regionLabels[dish.region]}
          </span>
        )}
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <h3 className="text-h3 font-display text-cream">{dish.name}</h3>

        {dish.altName && (
          <p className="mt-1 font-display text-sm italic text-cream/50">
            {dish.altName}
          </p>
        )}

        <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-cream/65">
          {dish.description}
        </p>

        {/* Fixed height, so the hairline rule lands on the same baseline across
            a row whether a dish has one pricing line or two. */}
        {(dish.price || dish.priceNote) && (
          <div className="mt-5 min-h-16 border-t border-cream/10 pt-4">
            {dish.price && (
              <p className="font-display text-lg text-ember">{dish.price}</p>
            )}
            {/* /50 is the floor for cream on char at this size — /45 measures
                4.16:1 and fails AA. */}
            {dish.priceNote && (
              <p className="mt-1 text-xs text-cream/50">{dish.priceNote}</p>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
