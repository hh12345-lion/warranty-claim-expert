"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavDropdown, isWithin } from "./NavDropdown";
import { Logo } from "@/components/brand/Brand";
import { NAV_DROPDOWNS, NAV_STANDALONE_LINKS } from "@/lib/navigation";

/** Client only for usePathname, so the current page is marked. Menus open with CSS. */
export function Header() {
  const pathname = usePathname() || "/";
  const contactActive = isWithin(pathname, "/contact");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur">
      {/* Keyed on the path so the mobile menu closes after each navigation. */}
      <input key={pathname} id="mobile-nav-toggle" type="checkbox" className="peer sr-only" aria-label="Toggle menu" />

      <div className="header-bar page-wrap flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Warranty Claim Expert, home"
          aria-current={pathname === "/" ? "page" : undefined}
          className="flex min-h-[4rem] min-w-0 shrink items-center lg:min-h-[4.5rem]"
        >
          <Logo className="h-10 w-auto sm:h-11 lg:h-12" />
        </Link>

        <nav className="hidden items-center xl:flex" aria-label="Main navigation">
          {NAV_DROPDOWNS.map((item) => (
            <NavDropdown key={item.label} item={item} pathname={pathname} />
          ))}
          {NAV_STANDALONE_LINKS.map((link) => {
            const active = isWithin(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex h-[4.5rem] items-center px-3 text-[0.9rem] font-medium transition-colors ${
                  active ? "text-primary" : "text-slate hover:text-accent"
                }`}
              >
                {link.label}
                {active && <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-accent" />}
              </Link>
            );
          })}
          <Link
            href="/contact"
            aria-current={contactActive ? "page" : undefined}
            className="ml-4 inline-flex min-h-[46px] items-center gap-2 rounded-t-full rounded-b-md bg-primary px-6 text-sm font-semibold text-white transition hover:bg-accent"
          >
            Submit enquiry
          </Link>
        </nav>

        <label
          htmlFor="mobile-nav-toggle"
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-t-full rounded-b-md bg-primary text-white xl:hidden"
        >
          <span className="sr-only">Menu</span>
          <svg className="icon-open h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h10" />
          </svg>
          <svg className="icon-close hidden h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </label>
      </div>

      <nav
        className="hidden max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-border bg-white peer-checked:block xl:hidden"
        aria-label="Mobile navigation"
      >
        <div className="page-wrap py-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`flex min-h-[52px] items-center border-b border-border font-heading text-lg font-semibold ${
              pathname === "/" ? "text-accent" : "text-primary"
            }`}
          >
            Home
          </Link>
          {NAV_DROPDOWNS.map((item) => (
            <NavDropdown key={item.label} item={item} pathname={pathname} mobile />
          ))}
          {NAV_STANDALONE_LINKS.map((link) => {
            const active = isWithin(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[52px] items-center border-b border-border font-heading text-lg font-semibold ${
                  active ? "text-accent" : "text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            aria-current={contactActive ? "page" : undefined}
            className="mt-5 flex min-h-[48px] items-center justify-center rounded-t-full rounded-b-md bg-primary px-5 font-semibold text-white"
          >
            Submit enquiry
          </Link>
        </div>
      </nav>
    </header>
  );
}
