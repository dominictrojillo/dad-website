import { contactLinks, site } from "@/content/site";

/**
 * Phone-only sticky bar with Text and Call.
 *
 * This is a deliberate bet: for a local, family-run food business, most orders
 * arrive by text message no matter what the website offers. Rather than fight
 * that with a form, the fastest path to Don stays pinned to the bottom of
 * every screen, and the reserve form serves the people who want to plan.
 */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cream/10 bg-char/95 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 divide-x divide-cream/10 pb-[env(safe-area-inset-bottom)]">
        <a
          href={contactLinks.sms}
          className="flex items-center justify-center gap-2.5 py-4 text-sm font-medium text-ember"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.3-.6L3 21l1.7-5.1A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Text to order
        </a>
        <a
          href={contactLinks.tel}
          className="flex items-center justify-center gap-2.5 py-4 text-sm font-medium text-cream"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 1.9.6 2.8a2 2 0 0 1-.4 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.8.6a2 2 0 0 1 1.7 2Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="sr-only">Call {site.contact.phoneDisplay}</span>
          <span aria-hidden="true">Call</span>
        </a>
      </div>
    </div>
  );
}
