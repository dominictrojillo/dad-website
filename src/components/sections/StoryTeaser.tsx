import { Reveal } from "@/components/ui/Reveal";
import { story } from "@/content/story";

/**
 * The first cream band on the site.
 *
 * Structurally this is the pivot from "fire" to "table" — the hero is dark and
 * smoky, this is warm and quiet. It also proves the type and colour system works
 * on a light ground, not just a dark one.
 */
export function StoryTeaser() {
  const { eyebrow, heading, body } = story.teaser;

  return (
    <section className="relative grain bg-cream text-cacao section-y">
      <div className="shell max-w-3xl text-center">
        <Reveal>
          {/* ember-deep, not ember — this sits on a cream ground. */}
          <p className="eyebrow text-ember-deep">{eyebrow}</p>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="mt-6 text-h2 font-display text-char">{heading}</h2>
        </Reveal>

        {body.map((paragraph, i) => (
          <Reveal key={i} delay={160 + i * 80}>
            <p className="mt-6 text-lead text-cacao/80">{paragraph}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
