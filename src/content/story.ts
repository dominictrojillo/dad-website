/**
 * Don's story, in his own facts.
 *
 * Kept out of the components because it gets used in three places — the teaser
 * on the home page, the About page, and the search description — and it should
 * only ever be written once.
 *
 * The shape of the story is deliberate: north, then south, then the lechon. Two
 * ends of the Philippines meeting on one grill is a genuinely better line than
 * "authentic family recipes", and it happens to be true.
 */

export const story = {
  /** Home page teaser. Short enough to read without deciding to. */
  teaser: {
    eyebrow: "Our story",
    heading: "Two ends of the Philippines, one grill.",
    body: [
      "Dones Trojillo grew up in Nueva Ecija, in the north, cooking papaitan, " +
        "lumpia, empanada, and pancit before he was old enough to be trusted " +
        "with the fire.",
      "Years later in San Jose, Batangas, he learned the south — kaldereta, " +
        "crispy pata, adobo, bulalo. The lechon came last, and he perfected it " +
        "on a grill he designed himself and had built to his own specification.",
      "People kept asking him to cook for them. Eventually he said yes.",
    ],
  },

  /**
   * Longer form, for the About page in a later milestone. Written as beats
   * rather than paragraphs so the page can lay them out against photographs.
   */
  chapters: [
    {
      place: "Nueva Ecija",
      region: "Northern Luzon",
      heading: "He started young, in the north.",
      body:
        "Papaitan, lumpia, empanada, pancit — the dishes of Nueva Ecija were the " +
        "first things Don learned to cook, at an age when most children are still " +
        "being kept away from the stove.",
    },
    {
      place: "San Jose, Batangas",
      region: "Southern Luzon",
      heading: "Then he learned the south.",
      body:
        "Living in Batangas taught him a different kitchen entirely — Batangas " +
        "kaldereta, crispy pata, adobo, bulalo. Richer, slower, built around the " +
        "long simmer rather than the quick fire.",
    },
    {
      place: "Ellicott City, Maryland",
      region: "Today",
      heading: "The lechon came last.",
      body:
        "Don perfected whole roast lechon on a grill of his own design, custom " +
        "built to his specification. Decades of northern and southern cooking, " +
        "plus everywhere his travels took him, turning over one fire.",
    },
  ],
} as const;
