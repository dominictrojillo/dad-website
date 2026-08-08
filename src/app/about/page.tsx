import Image from "next/image";
import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/PageHeader";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";
import { story } from "@/content/story";

export const metadata: Metadata = {
  title: "About",
  description:
    `${site.owner.name} learned to cook in Nueva Ecija, learned the south in ` +
    "Batangas, and perfected lechon on a grill he designed himself. The story " +
    `behind ${site.name}.`,
};

/**
 * About.
 *
 * The three chapters are laid out as a timeline rather than alternating
 * text-and-photo blocks. That is a content decision, not a stylistic one: every
 * photograph we have was taken in Maryland, so pairing one with the Nueva Ecija
 * or Batangas chapter would imply a documentary link that does not exist. The
 * typography carries the history; the single photograph below is honestly
 * present-day.
 */
export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={story.teaser.heading}
        intro="Two ends of the Philippines, four decades apart, and one grill in Maryland."
      />

      <section className="relative grain bg-cream text-cacao section-y">
        <div className="shell">
          <ol className="max-w-3xl">
            {story.chapters.map((chapter, i) => (
              <Reveal key={chapter.place} delay={Math.min(i * 90, 270)}>
                {/* Last-item spacing is decided here rather than with `last:`.
                    Reveal wraps each <li> in its own div, so every <li> is the
                    only child of its wrapper and `last:pb-0` matched all three,
                    silently cancelling the gap between chapters. */}
                <li
                  className={`relative border-l border-cacao/20 pl-8 sm:pl-12 ${
                    i === story.chapters.length - 1 ? "pb-0" : "pb-16"
                  }`}
                >
                  {/* The marker sits on the rule, so the three chapters read as
                      one continuous line rather than three separate blocks. */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-ember-deep"
                  />

                  <p className="eyebrow text-ember-deep">{chapter.region}</p>
                  <h2 className="mt-4 font-display text-h3 text-char">
                    {chapter.place}
                  </h2>
                  <p className="mt-5 text-h3 font-display leading-snug text-char/85">
                    {chapter.heading}
                  </p>
                  <p className="mt-4 max-w-xl text-lead text-cacao/80">
                    {chapter.body}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative grain overflow-hidden bg-char section-y">
        <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative aspect-4/5 overflow-hidden rounded-2xl">
              <Image
                src="/images/hero.jpg"
                alt={`${site.owner.name} beside a whole lechon he has just taken off the fire`}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover object-[50%_60%]"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <p className="eyebrow text-ember">Today</p>
              <blockquote className="mt-6 text-h2 font-display">
                &ldquo;People kept asking him to cook for them.
                <br />
                <span className="italic text-ember">Eventually he said yes.&rdquo;</span>
              </blockquote>
              <p className="mt-8 text-lead text-cream/75">
                {site.name} is a family kitchen in {site.location.city}, not a
                restaurant. Everything is cooked to order, by hand, by{" "}
                {site.owner.name} — usually with at least one of his children
                standing next to him.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
