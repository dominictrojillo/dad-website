/**
 * The menu. One entry per dish, grouped into categories.
 *
 * Two deliberate design decisions here:
 *
 * 1. `price` is a string, not a number. Lechon prices by size, trays price by
 *    half or full pan, and some things are genuinely "ask me". A number type
 *    would force a precision the business does not actually have.
 *
 * 2. `image` is optional. Dishes without a photo render as a typographic card
 *    instead of a grey box, so the menu looks finished at every stage rather
 *    than looking like it is waiting for something.
 *
 * See docs/MAINTENANCE.md for how to add a dish or change a price.
 */

export type Dish = {
  /** URL-safe id. Lowercase, hyphens, no spaces. */
  slug: string;
  name: string;
  /** Filipino or regional name, shown as a subtitle where it differs. */
  altName?: string;
  description: string;
  /** Display string. Use "from $X" when the real price varies. */
  price?: string;
  /** Extra pricing context — serving size, tray size, minimums. */
  priceNote?: string;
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

export const menu: MenuCategory[] = [
  {
    slug: "lechon",
    name: "Lechon",
    blurb:
      "The centerpiece. Roasted whole over charcoal until the skin cracks like glass.",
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
        priceNote: "Serves 40–60 · quoted by size · 2 days notice",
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
      },
      {
        slug: "caldereta",
        name: "Batangas Kaldereta",
        description:
          "The southern version Don learned in Batangas — beef stewed slow in " +
          "tomato, peppers, and liver sauce until it turns deep and glossy. The " +
          "dish that fills a house with its smell all afternoon.",
        priceNote: "By the half or full tray",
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
        featured: true,
      },
      {
        slug: "pancit",
        name: "Pancit",
        altName: "Pancit Bihon",
        description:
          "Rice noodles tossed with pork, shrimp, and vegetables. Served at every " +
          "birthday there has ever been — the noodles are for long life.",
        priceNote: "By the half or full tray",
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
        description:
          "Day-old rice fried hard with a great deal of toasted garlic.",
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

/** The four dishes surfaced on the home page. */
export const featuredDishes: Dish[] = allDishes.filter((dish) => dish.featured);
