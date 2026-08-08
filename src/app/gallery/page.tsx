import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/PageHeader";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { ClosingCTA } from "@/components/sections/ClosingCTA";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Whole lechon on the spit, longganisa cased by hand, the grill at dusk, " +
    "and the family kitchen mid-cook. Photographs of Don at work.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title={
          <>
            The fire, the kitchen,
            <br />
            <span className="italic text-ember">and everyone in it.</span>
          </>
        }
        intro="None of these were staged. They are what a cooking day actually looks like."
      />

      <section className="relative grain bg-char section-t-tight section-b">
        <div className="shell">
          <GalleryGrid />
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
