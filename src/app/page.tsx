import { Catering } from "@/components/sections/Catering";
import { ClosingCTA } from "@/components/sections/ClosingCTA";
import { FeaturedDishes } from "@/components/sections/FeaturedDishes";
import { GalleryStrip } from "@/components/sections/GalleryStrip";
import { Hero } from "@/components/sections/Hero";
import { StoryTeaser } from "@/components/sections/StoryTeaser";

/**
 * Home.
 *
 * The section order alternates dark and cream on purpose — fire, then table,
 * then fire again. That rhythm is the site's core visual idea, and it also
 * happens to track the customer's question order: who is he, what does he cook,
 * is it real, how do I order, how do I reach him.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <StoryTeaser />
      <FeaturedDishes />
      <GalleryStrip />
      <Catering />
      <ClosingCTA />
    </>
  );
}
