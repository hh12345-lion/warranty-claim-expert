import Link from "next/link";
import type { NavDropdown as NavDropdownType } from "@/lib/navigation";

type Props = {
  item: NavDropdownType;
  pathname: string;
  mobile?: boolean;
};

export function isWithin(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

export function dropdownActive(item: NavDropdownType, pathname: string) {
  return isWithin(pathname, item.href) || item.children.some((c) => isWithin(pathname, c.href));
}

/** Desktop panels open on hover or focus through CSS; mobile groups fold with details. */
export function NavDropdown({ item, pathname, mobile = false }: Props) {
  const active = dropdownActive(item, pathname);

  if (mobile) {
    return (
      <details className="fold border-b border-border" open={active}>
        <summary
          className={`flex min-h-[52px] items-center justify-between font-heading text-lg font-semibold ${
            active ? "text-accent" : "text-primary"
          }`}
        >
          {item.label}
          <span aria-hidden="true" className="fold-sign text-xl font-normal text-accent transition-transform">
            +
          </span>
        </summary>
        <ul className="pb-3">
          {item.children.map((child) => {
            const current = pathname === child.href;
            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-[42px] items-center gap-3 px-1 ${current ? "font-semibold text-accent" : "text-body"}`}
                >
                  <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${current ? "bg-accent" : "bg-amber"}`} />
                  {child.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </details>
    );
  }

  return (
    <div className="nav-item relative">
      <Link
        href={item.href}
        aria-haspopup="true"
        aria-current={active ? "page" : undefined}
        className={`relative inline-flex h-[4.5rem] items-center gap-1.5 px-3 text-[0.9rem] font-medium transition-colors ${
          active ? "text-primary" : "text-slate hover:text-accent"
        }`}
      >
        {item.label}
        <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M2 4 L6 8 L10 4" stroke="currentColor" strokeWidth="1.8" />
        </svg>
        {active && (
          <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-accent" />
        )}
      </Link>
      <div className="nav-panel absolute left-0 top-full z-50 w-[min(92vw,20rem)]">
        <div className="overflow-hidden rounded-b-2xl border border-border bg-white shadow-[var(--shadow-lift)]">
          <div className="flex items-center justify-between bg-primary px-5 py-3">
            <p className="font-heading text-sm font-semibold text-white">{item.label}</p>
            <span aria-hidden="true" className="lock-tab h-4 w-4" />
          </div>
          <ul className="max-h-[min(62vh,26rem)] overflow-y-auto py-2">
            {item.children.map((child) => {
              const current = pathname === child.href;
              return (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    aria-current={current ? "page" : undefined}
                    className={`flex items-center gap-3 px-5 py-2.5 text-[0.95rem] ${
                      current ? "bg-section-alt font-semibold text-primary" : "text-body hover:bg-section-alt hover:text-primary"
                    }`}
                  >
                    <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${current ? "bg-accent" : "bg-amber"}`} />
                    {child.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
