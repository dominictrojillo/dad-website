import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/PageHeader";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { DishRow } from "@/components/ui/DishRow";
import { Reveal } from "@/components/ui/Reveal";
import { menu } from "@/content/menu";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Whole lechon, lechon belly, and northern and southern Filipino dishes — " +
    `by the tray, the pot, or the pig. ${site.location.city}, ` +
    `${site.location.stateAbbr}.`,
};

export default function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow="The menu"
        title={
          <>
            Everything is cooked to order.
            <br />
            <span className="italic text-ember">Nothing sits waiting.</span>
          </>
        }
        intro={`Whole lechon needs ${site.leadTimes.lechon} notice. Everything else needs ${site.leadTimes.everythingElse}. Trays feed roughly 10 to 15 people.`}
      />

      {/* Sticky under the 5rem header. Jump links rather than a scroll-spy —
          five categories on one page do not need state, and a plain anchor
          works with JavaScript disabled and with the browser's find-in-page. */}
      <nav
        aria-label="Menu categories"
        className="sticky top-20 z-20 border-y border-cacao/15 bg-cream/95 backdrop-blur-md"
      >
        <ul className="flex gap-2 overflow-x-auto px-[clamp(1.25rem,5vw,3rem)] py-3">
          {menu.map((category) => (
            <li key={category.slug}>
              <a
                href={`#${category.slug}`}
                className="inline-block whitespace-nowrap rounded-full px-4 py-2 text-sm text-cacao/75 transition-colors hover:bg-cacao/10 hover:text-char"
              >
                {category.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="relative grain bg-cream text-cacao section-y">
        <div className="shell">
          {menu.map((category, i) => (
            <section
              key={category.slug}
              id={category.slug}
              // Clears the fixed header plus the sticky category bar so an
              // anchored heading is not hidden underneath them.
              className={`scroll-mt-36 ${i > 0 ? "mt-20" : ""}`}
            >
              <Reveal>
                <h2 className="text-h2 font-display text-char">{category.name}</h2>
              </Reveal>
              <Reveal delay={80}>
                <p className="mt-3 max-w-xl text-lead text-cacao/70">
                  {category.blurb}
                </p>
              </Reveal>

              <ul className="mt-8">
                {category.dishes.map((dish) => (
                  <DishRow key={dish.slug} dish={dish} />
                ))}
              </ul>
            </section>
          ))}

          <Reveal>
            <p className="mt-20 max-w-xl text-sm leading-relaxed text-cacao/70">
              Do not see what you are looking for? Don cooks a great deal more
              than this — ask him. Prices for large events are quoted per party.
            </p>
          </Reveal>
        </div>
      </div>

      <ClosingCTA />
    </>
  );
}
