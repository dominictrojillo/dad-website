/**
 * Photographs of Don cooking.
 *
 * Order matters twice over.
 *
 * Narratively it runs as a day: tying the belly, the pig on the fire, the
 * kitchen mid-cook, the evening grill, and finally Don and his son making
 * longganisa — which is the shot to end on.
 *
 * Structurally that same order also balances the two-column layout on the home
 * page to within about 30px. CSS columns fill top-to-bottom in source order, so
 * reordering these entries visibly changes how ragged the section looks.
 * Captions are written to be read, not to describe the obvious.
 */

export type GalleryImage = {
  src: string;
  /** Alt text for screen readers. Describes what is happening. */
  alt: string;
  /** Visible caption. Optional — omit for images that speak for themselves. */
  caption?: string;
  /** Intrinsic pixel dimensions. Required — they reserve the right amount of
   *  space before the image arrives, so the page never jumps while loading. */
  width: number;
  height: number;
};

export const gallery: GalleryImage[] = [
{
    src: "/images/gallery/preparing-lechon-belly.jpg",
    width: 1125,
    height: 2000,
    alt: "Don tying a rolled pork belly onto the spit, lemongrass and scallion inside",
    caption: "Lechon belly, tied by hand before it goes on",
  },
{
    src: "/images/gallery/lechon-on-the-spit.jpg",
    width: 1320,
    height: 743,
    alt: "A whole lechon on the spit, skin burnished deep amber",
    caption: "Hours over charcoal, on a grill he designed himself",
  },
{
    src: "/images/gallery/family-kitchen.jpg",
    width: 1320,
    height: 990,
    alt: "Three generations cooking together in the family kitchen",
    caption: "The kitchen, on a day when everyone is cooking",
  },
{
    src: "/images/gallery/grilling-at-dusk.jpg",
    width: 1320,
    height: 1760,
    alt: "Don grilling pork barbecue over charcoal at dusk, smoke rising through the trees",
    caption: "Pork barbecue, cooked past sundown",
  },
{
    src: "/images/gallery/making-longganisa.jpg",
    width: 1125,
    height: 2000,
    alt: "Don and his son making longganisa by hand in the family kitchen",
    caption: "Longganisa, cased by hand with his son",
  },
];
