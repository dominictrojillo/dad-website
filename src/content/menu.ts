/**
 * The menu. One entry per dish, grouped into categories.
 *
 * Three deliberate design decisions here:
 *
 * 1. `price` is a string, not a number. Lechon quotes by size, trays price by
 *    half or full pan, and some things are genuinely "ask me". A number type
 *    would force a precision the business does not actually have.
 *
 * 2. `image` is optional. Dishes without a photo render as a designed
 *    typographic card rather than a grey box, so the menu looks finished at
 *    every stage instead of looking like it is waiting for something.
 *
 * 3. `region` tags a dish north or south. Don learned the northern dishes as a
 *    boy in Nueva Ecija and the southern ones later in Batangas, so the menu
 *    carries his story without having to explain itself. Dishes that belong to
 *    neither — or to the whole country — simply leave it off.
 *
 * See docs/MAINTENANCE.md for how to add a dish or change a price.
 */

export type Region = "north" | "south";

export type Dish = {
  /** URL-safe id. Lowercase, hyphens, no spaces. */
  slug: string;
  name: string;
  /** Filipino or regional name, shown as a subtitle where it differs. */
  altName?: string;
  description: string;
  /** Display string. Use "from $X" or "Market price" when the real price varies. */
  price?: string;
  /** Extra pricing context — serving size, tray size, notice needed. */
  priceNote?: string;
  /** Where in the Philippines Don learned it. Optional. */
  region?: Region;
  /** Path under /public. Omit entirely if there is no photo yet. */
  image?: string;
  /** Alt text. Required whenever `image` is set. */
  imageAlt?: string;
  /** Surfaces the dish in the "Featured" row on the home page. */
  featured?: boolean;
  /** Renders a "Coming soon" state instead of a price. */
  comingSoon?: boolean;
};

export type MenuCategory = {
  slug: string;
  name: string;
  /** One line under the category heading. Sets expectations, adds warmth. */
  blurb: string;
  dishes: Dish[];
};

export const regionLabels: Record<Region, string> = {
  north: "Nueva Ecija · North",
  south: "Batangas · South",
};

export const menu: MenuCategory[] = [
  {
    slug: "lechon",
    name: "Lechon",
    blurb:
      "The centerpiece. Roasted whole over charcoal on a grill Don designed himself.",
    dishes: [
      {
        slug: "whole-lechon",
        name: "Whole Lechon",
        altName: "Lechon Baboy",
        description:
          "A whole pig, stuffed with lemongrass and garlic, turned over coals for " +
          "hours until the skin blisters and the meat pulls apart with a fork. " +
          "This is the dish people plan a party around.",
        // Quoted per pig rather than listed: size, weight, and headcount vary
        // far too much for a single number to be honest.
        price: "Market price",
        // "quoted by size" was redundant next to "Market price" and pushed the
        // note onto a third line, orphaning a separator.
        priceNote: "Serves 40–60 · 2 days notice",
        image: "/images/gallery/lechon-on-the-spit.jpg",
        imageAlt: "A whole lechon roasting on the spit, skin burnished deep amber",
        featured: true,
      },
      {
        slug: "lechon-belly",
        name: "Lechon Belly",
        altName: "Lechon Liempo",
        description:
          "Pork belly rolled around lemongrass, scallion, and chili, tied by hand " +
          "and roasted the same way as the whole pig. All the crackling, sized for " +
          "a family dinner instead of a fiesta.",
        price: "$150",
        priceNote: "Serves 8–12 · 2 days notice",
        image: "/images/gallery/preparing-lechon-belly.jpg",
        imageAlt: "Don tying a rolled pork belly onto the spit before roasting",
        featured: true,
      },
    ],
  },
  {
    slug: "mains",
    name: "Mains",
    blurb: "Grilled over live fire or simmered slow. Ordered by the tray.",
    dishes: [
      {
        slug: "chicken-inasal",
        name: "Chicken Inasal",
        description:
          "Chicken marinated in calamansi, ginger, and annatto, then grilled over " +
          "charcoal and basted until the edges char. Bright, smoky, and citrus-sharp.",
        priceNote: "By the half or full tray",
        featured: true,
      },
      {
        slug: "adobo",
        name: "Adobo",
        description:
          "Chicken or pork braised in soy, vinegar, garlic, peppercorn, and bay " +
          "until the sauce turns dark and clings. The dish every Filipino family " +
          "argues about and every one of them makes differently.",
        priceNote: "By the half or full tray",
        region: "south",
      },
      {
        slug: "crispy-pata",
        name: "Crispy Pata",
        description:
          "Pork knuckle simmered until tender, then fried hard so the skin shatters " +
          "and the meat underneath stays soft. Served with a sharp vinegar dip.",
        priceNote: "By the piece · 1 day notice",
        region: "south",
      },
      {
        slug: "bulalo",
        name: "Bulalo",
        description:
          "Beef shank and marrow bones simmered for hours into a clear, deep broth " +
          "with corn and cabbage. Batangas in a bowl — you eat the marrow first.",
        priceNote: "By the pot",
        region: "south",
      },
      {
        slug: "caldereta",
        name: "Batangas Kaldereta",
        description:
          "The southern version Don learned in Batangas — beef stewed slow in " +
          "tomato, peppers, and liver sauce until it turns deep and glossy. The " +
          "dish that fills a house with its smell all afternoon.",
        priceNote: "By the half or full tray",
        region: "south",
      },
      {
        slug: "pork-bbq",
        name: "Pork BBQ",
        altName: "Pork Barbecue Skewers",
        description:
          "Sweet-and-savory marinated pork threaded onto skewers and grilled until " +
          "the glaze caramelizes and catches at the corners.",
        priceNote: "By the dozen",
        image: "/images/gallery/grilling-at-dusk.jpg",
        imageAlt: "Don grilling pork barbecue over charcoal at dusk, smoke rising",
      },
      {
        slug: "longganisa",
        name: "Longganisa",
        description:
          "Filipino sausage, ground and cased by hand in the kitchen — garlicky, " +
          "faintly sweet, and best with garlic rice and a fried egg.",
        priceNote: "By the pound",
        region: "north",
        image: "/images/gallery/making-longganisa.jpg",
        imageAlt: "Don and his son making longganisa by hand in the family kitchen",
      },
      {
        slug: "sisig",
        name: "Sisig",
        description:
          "Crisped pork, onion, and chili with a squeeze of calamansi, served " +
          "sizzling. Rich, sour, and a little bit dangerous.",
        priceNote: "By the half or full tray",
        region: "north",
      },
      {
        slug: "papaitan",
        name: "Papaitan",
        description:
          "The northern stew Don grew up on — goat or beef offal simmered with " +
          "ginger and chili, finished bitter the way Ilocanos intend it. Not a " +
          "beginner's dish, and not pretending to be.",
        priceNote: "By the pot · 1 day notice",
        region: "north",
      },
    ],
  },
  {
    slug: "starters",
    name: "Starters & Noodles",
    blurb: "The plates that empty first.",
    dishes: [
      {
        slug: "lumpia",
        name: "Lumpia",
        description:
          "Hand-rolled spring rolls, fried to a hard crackle and served with a " +
          "sweet-sour dip. Rolled by however many people are in the kitchen.",
        priceNote: "By the 50 or 100 pieces",
        region: "north",
        featured: true,
      },
      {
        slug: "empanada",
        name: "Empanada",
        description:
          "Northern-style, with an achuete-stained crust fried until crisp and " +
          "filled with longganisa, egg, and green papaya. Eaten standing up, with " +
          "vinegar.",
        priceNote: "By the dozen",
        region: "north",
      },
      {
        slug: "pancit",
        name: "Pancit",
        altName: "Pancit Bihon",
        description:
          "Rice noodles tossed with pork, shrimp, and vegetables. Served at every " +
          "birthday there has ever been — the noodles are for long life.",
        priceNote: "By the half or full tray",
        region: "north",
      },
    ],
  },
  {
    slug: "rice",
    name: "Rice",
    blurb: "Order enough. You will want more than you think.",
    dishes: [
      {
        slug: "garlic-rice",
        name: "Garlic Rice",
        altName: "Sinangag",
        description: "Day-old rice fried hard with a great deal of toasted garlic.",
        priceNote: "By the tray",
      },
      {
        slug: "steamed-rice",
        name: "Steamed Rice",
        description: "Plain jasmine rice, hot, by the tray.",
        priceNote: "By the tray",
      },
    ],
  },
  {
    slug: "sweets",
    name: "Sweets",
    blurb: "Coming soon to the menu — ask if you want them for an event.",
    dishes: [
      {
        slug: "halo-halo",
        name: "Halo-Halo",
        description:
          "Shaved ice layered with sweet beans, jackfruit, leche flan, and ube, " +
          "topped with evaporated milk. Mixed together before eating.",
        comingSoon: true,
      },
      {
        slug: "taho",
        name: "Taho",
        description:
          "Warm silken tofu with brown sugar syrup and tapioca pearls. Breakfast, " +
          "or dessert, or both.",
        comingSoon: true,
      },
    ],
  },
];

/** Flat list — handy for the reserve form's dish picker. */
export const allDishes: Dish[] = menu.flatMap((category) => category.dishes);

/** The dishes surfaced on the home page. */
export const featuredDishes: Dish[] = allDishes.filter((dish) => dish.featured);
