import { Button } from "@/components/ui/Button";
import { DishCard } from "@/components/ui/DishCard";
import { Reveal } from "@/components/ui/Reveal";
import { featuredDishes } from "@/content/menu";
import { contactLinks } from "@/content/site";

/**
 * Four dishes, chosen in content/menu.ts with `featured: true`.
 *
 * Deliberately not the whole menu. The job of this section is to make one
 * specific thing look worth driving across town for, and a wall of sixteen
 * cards does the opposite.
 */
export function FeaturedDishes() {
  return (
    // Tight bottom pad: the gallery below shares this background, so a full pad
    // on both sides of the join reads as a hole rather than a section break.
    <section className="relative grain bg-char section-t section-b-tight">
      <div className="shell">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow text-ember">What he cooks</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-6 text-h2 font-display">
              Start with the lechon.
              <br />
              <span className="italic text-cream/55">Then work outward.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDishes.map((dish, i) => (
            // Stagger caps out deliberately — past ~240ms the last card feels
            // like it is lagging rather than arriving.
            <Reveal key={dish.slug} delay={Math.min(i * 80, 240)} className="h-full">
              <DishCard dish={dish} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-14 flex flex-wrap items-center gap-4">
            <Button href={contactLinks.sms}>Text to order</Button>
            <p className="text-sm text-cream/50">
              Tell him the date and how many people. He&rsquo;ll take it from there.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
