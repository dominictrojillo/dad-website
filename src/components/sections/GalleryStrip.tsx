import Image from "next/image";

import { Reveal } from "@/components/ui/Reveal";
import { gallery } from "@/content/gallery";

/**
 * The photographs.
 *
 * These five frames are a mix of tall and wide, and forcing them into a uniform
 * grid means cropping the best one — the whole lechon on the spit is a 1.78
 * landscape, and squeezing it into a portrait tile cuts off both ends of the
 * pig. So neither layout crops anything:
 *
 *   Phone   a snap scroller of fixed height and free width. Each photo keeps
 *           its own proportions and the section stays one screen tall instead
 *           of five.
 *   Desktop CSS multi-column, which flows mixed heights without leaving holes.
 *           A 12-column grid with explicit spans cannot do this — the row that
 *           does not add up to twelve leaves a gap, which is exactly what a
 *           span-based version of this section did.
 *
 * Two columns rather than three: with five frames, two of them tall portraits,
 * three columns cannot balance and leave the middle one ending ~500px short.
 * Two columns and the source order set in content/gallery.ts come out even to
 * within about 30px, and the photographs get to be bigger besides.
 */
export function GalleryStrip() {
  return (
    <section className="relative grain overflow-hidden bg-char section-t-tight section-b">
      <div className="shell">
        <Reveal>
          <p className="eyebrow text-ember">In the yard, in the kitchen</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-6 max-w-2xl text-h2 font-display">
            Nothing here was cooked for a photograph.
          </h2>
        </Reveal>
      </div>

      {/* Phone: full-bleed scroller. The shell gutter becomes scroll padding so
          the first frame still lines up with the heading above it. */}
      <div
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1.25rem,5vw,3rem)] pb-4 md:hidden"
        role="region"
        aria-label="Photographs of Don cooking"
        tabIndex={0}
      >
        {gallery.map((image) => (
          <figure
            key={image.src}
            className="shrink-0 snap-start last:pr-[clamp(1.25rem,5vw,3rem)]"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="90vw"
              // max-w-none defeats Tailwind's preflight img rule, which would
              // otherwise clamp these to the container and undo the free width.
              className="h-[54vh] w-auto max-w-none rounded-2xl object-cover"
            />
            {image.caption && (
              <figcaption className="mt-3 max-w-[70vw] text-sm text-cream/55">
                {image.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {/* Desktop: multi-column flow. */}
      <div className="shell mt-12 hidden md:block">
        <div className="columns-2 gap-6">
          {gallery.map((image, i) => (
            <Reveal
              key={image.src}
              delay={Math.min(i * 70, 210)}
              className="mb-6 break-inside-avoid"
            >
              <figure>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 768px) 45vw, 90vw"
                  className="h-auto w-full rounded-2xl"
                />
                {image.caption && (
                  <figcaption className="mt-3 text-sm text-cream/55">
                    {image.caption}
                  </figcaption>
                )}
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
