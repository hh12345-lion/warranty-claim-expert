import Link from "next/link";
import { ArchPhoto } from "@/components/brand/Brand";
import type { Photo } from "@/lib/photos";

type Breadcrumb = { label: string; href?: string };

type PageHeroProps = {
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  photo?: Photo;
};

export function PageHero({ title, subtitle, breadcrumbs, photo }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-section-alt">
      <div
        className={`page-wrap relative grid gap-12 py-12 md:py-16 ${
          photo ? "lg:grid-cols-12 lg:items-center lg:gap-16" : ""
        }`}
      >
        <div className={photo ? "lg:col-span-7" : "max-w-3xl"}>
          <h1 className="font-heading text-3xl font-semibold leading-[1.1] text-heading sm:text-4xl lg:text-[2.9rem]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">{subtitle}</p>
          )}
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mt-8 flex">
              <ol className="flex flex-wrap items-center gap-x-1 gap-y-1 rounded-2xl border border-border bg-white px-4 py-2 text-xs font-medium text-muted sm:text-sm">
                {breadcrumbs.map((crumb, i) => (
                  <li key={i} className="flex items-center gap-1">
                    {i > 0 && (
                      <span aria-hidden="true" className="mx-1 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                    {crumb.href ? (
                      <Link href={crumb.href} className="transition hover:text-accent">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-heading" aria-current="page">
                        {crumb.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>
        {photo && (
          <div className="relative lg:col-span-5">
            <span
              aria-hidden="true"
              className="arch-frame absolute -inset-x-4 -top-4 bottom-10 hidden border-2 border-slate/25 lg:block"
            />
            <ArchPhoto photo={photo} priority ratio="aspect-[5/4] lg:aspect-[4/5]" sizes="(min-width: 1024px) 38vw, 100vw" />
          </div>
        )}
      </div>
    </section>
  );
}
