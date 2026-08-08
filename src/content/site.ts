/**
 * Every piece of business information on the site comes from this one file.
 *
 * If a phone number, an email address, or a lead time needs to change, change
 * it here once and it updates on every page. Nothing is typed twice.
 *
 * See docs/MAINTENANCE.md for a plain-English guide to editing this file.
 */

export const site = {
  name: "Don's Comedor",
  /** Used in the <title> tag and when the site is shared as a link. */
  tagline: "Filipino home cooking, cooked over fire",
  /** One sentence. Shows up in Google results and link previews. */
  description:
    "Whole roast lechon, lechon belly, and Filipino home cooking for parties, " +
    "gatherings, and celebrations in Ellicott City, Maryland. Northern and " +
    "southern Filipino dishes cooked by hand by Dones Trojillo.",

  owner: {
    name: "Dones Trojillo",
    /** Where the name comes from — used in the About story. */
    shortName: "Don",
  },

  /**
   * PLACEHOLDER CONTACT DETAILS — see docs/BEFORE-LAUNCH.md
   *
   * Don has not decided which number and address to publish, so nothing
   * personal is on the live site. These stand in until he does.
   *
   * The number is from 555-0100–555-0199, a block the North American
   * numbering plan reserves for fiction. It can never ring a real person, so
   * there is no chance of a stranger being called by mistake.
   *
   * When the real details are ready: replace all three values, set
   * `isLaunched` to true below, and redeploy. Nothing else needs touching —
   * every phone number, mail link, and tap-to-text on the site reads from here.
   */
  contact: {
    phoneDisplay: "(410) 555-0142",
    /** E.164 format. Used for tel: and sms: links — keep the +1. */
    phoneE164: "+14105550142",
    email: "hello@donscomedor.com",
  },

  location: {
    city: "Ellicott City",
    state: "Maryland",
    stateAbbr: "MD",
    /** Shown as the service area. We deliberately do not publish a street
     *  address — this is a home kitchen, not a storefront. */
    serviceArea: "Ellicott City and the greater Baltimore area",
  },

  /**
   * How much notice Don needs. Surfaced on the menu and in the request form so
   * nobody asks for a whole pig on a Tuesday night.
   */
  leadTimes: {
    lechon: "2 days",
    everythingElse: "1 day",
  },

  /** Set to null to hide. Add handles as he creates them. */
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
  },

  /**
   * Deployed URL. Used for canonical links and social share previews, so it has
   * to match where the site actually lives. Update it when a real domain
   * (donscomedor.com) is connected.
   */
  url: "https://dad-website-tawny.vercel.app",

  /**
   * Is this the real, public site yet?
   *
   * While false the site asks search engines not to index it, and structured
   * data omits contact details. That keeps a placeholder phone number out of
   * Google — which matters, because a wrong number in search results can
   * outlive the page it came from by months.
   *
   * Flip to true once the real contact details above are in place.
   */
  isLaunched: false,
} as const;

/** Convenience links so components never rebuild these strings by hand. */
export const contactLinks = {
  tel: `tel:${site.contact.phoneE164}`,
  sms: `sms:${site.contact.phoneE164}`,
  email: `mailto:${site.contact.email}`,
} as const;

/**
 * Primary navigation.
 *
 * Links are added here only once the page behind them is genuinely finished. A
 * nav that points at a half-built page reads as a broken site, which is the
 * opposite of what this project is for. Menu, Reserve, Gallery, and About each
 * join this list as they ship.
 */
export const navigation: ReadonlyArray<{ label: string; href: string }> = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Reserve", href: "/reserve" },
];
