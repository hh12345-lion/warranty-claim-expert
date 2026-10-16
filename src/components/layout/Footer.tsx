import Link from "next/link";
import { PreferredSourceButton } from "@/components/layout/PreferredSourceButton";
import { CookieSettingsButton } from "@/components/layout/CookieSettingsButton";
import { LogoLight, Mark } from "@/components/brand/Brand";
import { COMPANY_EMAIL } from "@/lib/site";
import { SERVICE_NAV_LINKS, DISPUTE_TYPE_NAV_LINKS, RESOURCES_NAV_LINKS } from "@/lib/navigation";

const FOOTER_LINK_GROUPS = [
  { title: "Services", links: SERVICE_NAV_LINKS.slice(0, 6) },
  { title: "Disputes", links: DISPUTE_TYPE_NAV_LINKS },
  {
    title: "Resources",
    links: [
      ...RESOURCES_NAV_LINKS,
      { href: "/how-warranty-claims-work", label: "How claims work" },
      { href: "/glossary", label: "Glossary" },
      { href: "/faq", label: "FAQ" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto bg-primary text-cream">
      <div className="relative overflow-hidden">
        <Mark tone="light" className="pointer-events-none absolute -bottom-24 -right-16 hidden w-[22rem] opacity-[0.06] lg:block" />
        <div className="page-wrap relative grid gap-12 py-14 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Warranty Claim Expert, home" className="inline-block">
              <LogoLight className="h-12 w-auto" />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-cream/80">
              Forensic accountant expert witnesses for M&amp;A warranty claims, completion accounts, earn-outs,
              and locked box disputes.
            </p>
            <a
              href={`mailto:${COMPANY_EMAIL}`}
              className="font-ui mt-6 inline-block text-sm font-semibold text-amber underline-offset-4 hover:underline"
            >
              {COMPANY_EMAIL}
            </a>
            <div>
              <Link
                href="/contact"
                className="font-ui mt-6 inline-flex min-h-[46px] items-center rounded-t-full rounded-b-md bg-accent px-6 text-sm font-semibold text-white transition hover:bg-accent-hover"
              >
                Submit enquiry
              </Link>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="font-ui flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber">
                  <span aria-hidden="true" className="lock-tab h-3 w-3" />
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-[0.95rem] text-cream/80 transition hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#141c31]">
        <div className="page-wrap font-ui flex flex-col gap-4 py-5 text-xs text-cream/65 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Warranty Claim Expert</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="transition hover:text-white">Privacy</Link>
            <Link href="/terms" className="transition hover:text-white">Terms</Link>
            <Link href="/cookie-policy" className="transition hover:text-white">Cookies</Link>
            <CookieSettingsButton className="transition hover:text-white" />
            <Link href="/image-credits" className="transition hover:text-white">Image credits</Link>
            <PreferredSourceButton theme="dark" />
          </div>
        </div>
      </div>
    </footer>
  );
}
