import Link from "next/link";

import { Wordmark } from "@/components/ui/Wordmark";
import { contactLinks, navigation, site } from "@/content/site";

export function Footer() {
  return (
    // Bottom padding clears the mobile action bar; it collapses on desktop
    // where that bar is not rendered.
    <footer className="relative grain border-t border-cream/10 bg-char pb-28 md:pb-0">
      <div className="shell py-16">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <Wordmark size="lg" />
            <p className="mt-6 text-sm leading-relaxed text-cream/60">
              {site.tagline}. Made by hand by {site.owner.name} in{" "}
              {site.location.city}, {site.location.stateAbbr}.
            </p>
          </div>

          <div className="grid gap-12 sm:grid-cols-2 sm:gap-20">
            {/* A one-item nav column reads as an unfinished site, so it only
                appears once there is somewhere else to actually go. */}
            {navigation.length > 1 && (
              <div>
                <h2 className="eyebrow text-ember">Visit</h2>
                <ul className="mt-5 space-y-3 text-sm">
                  {navigation.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-cream/70 transition-colors hover:text-ember"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="eyebrow text-ember">Get in touch</h2>
              <ul className="mt-5 space-y-3 text-sm">
                <li>
                  <a
                    href={contactLinks.tel}
                    className="text-cream/70 transition-colors hover:text-ember"
                  >
                    {site.contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={contactLinks.email}
                    className="break-words text-cream/70 transition-colors hover:text-ember"
                  >
                    {site.contact.email}
                  </a>
                </li>
                <li className="pt-1 text-cream/50">{site.location.serviceArea}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-cream/10 pt-8">
          <p className="text-xs text-cream/60">
            © {new Date().getFullYear()} {site.name}. Cooked with love in{" "}
            {site.location.city}.
          </p>
        </div>
      </div>
    </footer>
  );
}
