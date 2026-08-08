import { menu } from "@/content/menu";
import { site } from "@/content/site";

/**
 * Schema.org data for Google — the block that produces a rich result with
 * hours, area served, and a menu link rather than a plain blue link.
 *
 * Contact details are omitted entirely until site.isLaunched is true. Emitting
 * a placeholder telephone number in structured data is worse than emitting
 * none: search engines treat it as an authoritative business fact and surface
 * it directly, so a fictional number could be shown as Don's.
 */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: site.name,
    description: site.description,
    url: site.url,
    image: `${site.url}/og.jpg`,
    servesCuisine: "Filipino",
    priceRange: "$$",
    founder: { "@type": "Person", name: site.owner.name },
    areaServed: {
      "@type": "City",
      name: site.location.city,
      containedInPlace: { "@type": "State", name: site.location.state },
    },
    // No street address: this is a home kitchen, not a storefront.
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: site.location.stateAbbr,
      addressCountry: "US",
    },
    ...(site.isLaunched
      ? { telephone: site.contact.phoneE164, email: site.contact.email }
      : {}),
    hasMenu: {
      "@type": "Menu",
      url: `${site.url}/menu`,
      hasMenuSection: menu.map((category) => ({
        "@type": "MenuSection",
        name: category.name,
        description: category.blurb,
        hasMenuItem: category.dishes.map((dish) => ({
          "@type": "MenuItem",
          name: dish.name,
          description: dish.description,
        })),
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is data we generated, not user input, so there is
      // nothing here for a script tag to break out of.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
