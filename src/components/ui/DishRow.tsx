import Image from "next/image";

import { DishPlaceholder } from "@/components/ui/DishPlaceholder";
import { regionLabels, type Dish } from "@/content/menu";

/**
 * One dish, as a row on the menu page.
 *
 * Rows rather than the photo cards used on the home page, for two reasons.
 * Eighteen cards is an enormous amount of scrolling for a page people arrive at
 * already knowing they want to read prices. And most dishes have no photograph
 * yet — a grid makes every gap conspicuous, whereas a list simply reads as a
 * menu, which is what it is. Thumbnails are a bonus here, not the structure.
 *
 * This renders on cream, so gold appears as ember-deep. See globals.css.
 */
export function DishRow({ dish }: { dish: Dish }) {
  return (
    <li className="flex gap-5 border-b border-cacao/15 py-7 last:border-b-0 sm:gap-7">
      {/* Every row gets a thumbnail slot, photo or not. Rendering it only when
          an image exists left a ragged left edge running down each category,
          because the dishes with photos indented and the ones without did not. */}
      <div className="relative size-20 shrink-0 overflow-hidden rounded-xl sm:size-28">
        {dish.image ? (
          <Image
            src={dish.image}
            alt={dish.imageAlt ?? dish.name}
            fill
            sizes="112px"
            className="object-cover"
          />
        ) : (
          <DishPlaceholder
            name={dish.name}
            tone="light"
            letterClassName="text-4xl sm:text-5xl"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
        <div className="max-w-prose">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-h3 font-display text-char">{dish.name}</h3>
            {dish.altName && (
              <span className="font-display text-sm italic text-cacao/70">
                {dish.altName}
              </span>
            )}
            {dish.comingSoon && (
              <span className="rounded-full bg-cacao/10 px-2.5 py-1 text-[0.625rem] font-medium uppercase tracking-wider text-cacao/80">
                Coming soon
              </span>
            )}
          </div>

          {dish.region && (
            <p className="eyebrow mt-2 text-ember-deep">{regionLabels[dish.region]}</p>
          )}

          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-cacao/75">
            {dish.description}
          </p>
        </div>

        {/* Right-aligned and non-shrinking on desktop so every price in a
            category lines up in one column; stacked underneath on phones. */}
        {(dish.price || dish.priceNote) && (
          <div className="shrink-0 sm:w-48 sm:text-right">
            {dish.price && (
              <p className="font-display text-lg text-ember-deep">{dish.price}</p>
            )}
            {dish.priceNote && (
              <p className="mt-0.5 text-xs leading-relaxed text-cacao/70">
                {dish.priceNote}
              </p>
            )}
          </div>
        )}
      </div>
    </li>
  );
}
