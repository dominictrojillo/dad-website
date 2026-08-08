"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import { gallery } from "@/content/gallery";

/**
 * The full gallery, with a lightbox.
 *
 * Same two-column flow as the home page strip — CSS multi-column, because these
 * photographs are a mix of tall and wide and a uniform grid would crop the best
 * one. The lightbox is hand-rolled rather than a dependency: it needs a focus
 * trap, Escape, arrow keys, and a scroll lock, which is perhaps sixty lines,
 * against a library that would ship more than the rest of this page combined.
 */
export function GalleryGrid() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isOpen = openIndex !== null;

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpenIndex((current) =>
        current === null
          ? null
          : (current + delta + gallery.length) % gallery.length,
      ),
    [],
  );

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };

    // Lock the page behind the overlay, and put the scrollbar's width back as
    // padding so the layout underneath does not jump sideways as it locks.
    const { body } = document;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    const previous = { overflow: body.style.overflow, padding: body.style.paddingRight };
    body.style.overflow = "hidden";
    if (gap > 0) body.style.paddingRight = `${gap}px`;

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      body.style.overflow = previous.overflow;
      body.style.paddingRight = previous.padding;
    };
  }, [isOpen, close, step]);

  const active = openIndex === null ? null : gallery[openIndex];

  return (
    <>
      <div className="columns-1 gap-6 sm:columns-2">
        {gallery.map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            aria-label={`View larger: ${image.alt}`}
            className="mb-6 block w-full break-inside-avoid text-left"
          >
            <figure>
              <div className="overflow-hidden rounded-2xl">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 640px) 45vw, 90vw"
                  className="h-auto w-full transition-transform duration-700 ease-[var(--ease-brand)] hover:scale-[1.03]"
                />
              </div>
              {image.caption && (
                <figcaption className="mt-3 text-sm text-cream/55">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          </button>
        ))}
      </div>

      {/* Both checks so TypeScript narrows openIndex for the counter below;
          `active` alone tells it nothing about openIndex. */}
      {active !== null && openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={close}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-char/97 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            // autoFocus moves focus into the dialog so Escape and the arrow
            // keys work immediately without a click.
            autoFocus
            className="absolute right-4 top-4 rounded-full p-3 text-cream/70 transition-colors hover:text-ember sm:right-6 sm:top-6"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          {/* Stop clicks on the image itself from closing the overlay. */}
          <figure onClick={(event) => event.stopPropagation()} className="max-h-full">
            <Image
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              sizes="90vw"
              className="max-h-[78vh] w-auto rounded-xl object-contain"
              priority
            />
            {active.caption && (
              <figcaption className="mt-4 text-center text-sm text-cream/70">
                {active.caption}
              </figcaption>
            )}
          </figure>

          <div
            onClick={(event) => event.stopPropagation()}
            className="mt-6 flex items-center gap-6"
          >
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photograph"
              className="rounded-full border border-cream/25 px-5 py-2.5 text-sm text-cream/80 transition-colors hover:border-ember hover:text-ember"
            >
              Previous
            </button>
            <p aria-live="polite" className="text-sm tabular-nums text-cream/50">
              {openIndex + 1} / {gallery.length}
            </p>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photograph"
              className="rounded-full border border-cream/25 px-5 py-2.5 text-sm text-cream/80 transition-colors hover:border-ember hover:text-ember"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </>
  );
}
