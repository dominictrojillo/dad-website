import { Hero } from "@/components/sections/Hero";
import { StoryTeaser } from "@/components/sections/StoryTeaser";

/**
 * Home.
 *
 * Milestone 1 establishes the two grounds the whole site alternates between —
 * dark for the cooking, cream for the table. Featured dishes, catering, and the
 * gallery strip slot in between these two in Milestone 2.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <StoryTeaser />
    </>
  );
}
