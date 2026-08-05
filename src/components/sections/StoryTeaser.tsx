import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

/**
 * The first cream band on the site.
 *
 * Structurally this is the pivot from "fire" to "table" — the hero is dark and
 * smoky, this is warm and quiet. It also proves the type and colour system
 * works on a light ground, not just a dark one.
 */
export function StoryTeaser() {
  return (
    <section className="relative grain bg-cream text-cacao section-y">
      <div className="shell max-w-3xl text-center">
        <Reveal>
          {/* ember-deep, not ember — this sits on a cream ground. */}
          <p className="eyebrow text-ember-deep">Our story</p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="mt-6 text-h2 font-display text-char">
            He learned to cook in his parents&rsquo; kitchen in Manila.
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-7 text-lead text-cacao/80">
            {site.owner.name} has been cooking for family his whole life — first
            beside his parents in the Philippines, now beside his own children in{" "}
            {site.location.city}. The lumpia gets rolled by whoever is standing in
            the kitchen. The pig goes on the fire before sunrise.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <p className="mt-6 text-lead text-cacao/80">
            {site.name} is what happens when he decides to share it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
