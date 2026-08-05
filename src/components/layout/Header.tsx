"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Wordmark } from "@/components/ui/Wordmark";
import { contactLinks, navigation, site } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // The header is transparent over the hero and gains a background once you
  // scroll past it, so the photograph is never boxed in by a bar.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on navigation, and lock the page behind it while open.
  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ease-[var(--ease-brand)] ${
          scrolled || menuOpen
            ? "bg-char/90 backdrop-blur-md border-b border-cream/10"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="shell flex h-20 items-center justify-between">
          <Link href="/" aria-label={`${site.name} — home`}>
            <Wordmark size="md" />
          </Link>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
            {navigation.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-sm tracking-wide transition-colors duration-300 hover:text-ember ${
                    active ? "text-ember" : "text-cream/80"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={contactLinks.tel}
              className="rounded-full border border-ember/50 px-5 py-2.5 text-sm font-medium text-ember transition-all duration-300 hover:bg-ember hover:text-char"
            >
              {site.contact.phoneDisplay}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="-mr-2 p-2 text-cream md:hidden"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d={menuOpen ? "M6 6l12 12M18 6L6 18" : "M3 7h18M3 17h18"}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        hidden={!menuOpen}
        className="fixed inset-0 z-30 bg-char/98 backdrop-blur-lg md:hidden"
      >
        <nav
          className="shell flex h-full flex-col justify-center gap-2 pb-24"
          aria-label="Mobile"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-cream/10 py-5 font-display text-3xl text-cream transition-colors hover:text-ember"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={contactLinks.tel}
            className="py-5 font-display text-3xl text-ember"
          >
            {site.contact.phoneDisplay}
          </a>
        </nav>
      </div>
    </>
  );
}
