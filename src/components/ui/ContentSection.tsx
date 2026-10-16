import Image from "next/image";
import Link from "next/link";
import { assignedPhoto } from "@/lib/page-photos";
import type { Photo } from "@/lib/photos";
import { type ReactNode } from "react";

type ContentSectionProps = {
  children: ReactNode;
  alt?: boolean;
  className?: string;
};

export function ContentSection({
  children,
  alt = false,
  className = "",
}: ContentSectionProps) {
  return (
    <section
      className={`py-12 md:py-16 ${alt ? "bg-section-alt" : "bg-surface"} ${className}`}
    >
      <div className="page-wrap">{children}</div>
    </section>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="prose-content max-w-3xl space-y-6 text-body leading-relaxed [&_h2]:mt-10 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-heading [&_h3]:mt-8 [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-heading [&_li]:ml-5 [&_li]:list-disc [&_ol]:list-decimal [&_ol>li]:list-decimal [&_p]:text-base [&_ul]:space-y-2">
      {children}
    </div>
  );
}

export function FAQList({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <details
          key={i}
          className="fold group rounded-t-2xl border border-border bg-white card-shadow"
        >
          <summary className="flex min-h-[44px] cursor-pointer items-center justify-between px-5 py-4 text-left font-semibold text-heading marker:content-none [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span
              className="fold-sign ml-4 shrink-0 text-xl font-normal text-accent transition-transform"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <div className="border-t border-border px-5 py-4 text-body">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  );
}

export function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="overflow-x-auto border border-border">
      <table className="w-full min-w-[480px] text-left text-sm">
        <thead className="bg-section-alt">
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                className="px-4 py-3 font-semibold text-heading"
                scope="col"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr
              key={ri}
              className="border-t border-border even:bg-section-alt/50"
            >
              {row.map((cell, ci) => (
                <td key={ci} className="px-4 py-3 text-body">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CardGrid({
  children,
  cols = 3,
}: {
  children: ReactNode;
  cols?: 2 | 3 | 4;
}) {
  const colClass =
    cols === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : cols === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid gap-5 ${colClass}`}>{children}</div>
  );
}

export function LinkCard({
  href,
  title,
  description,
  photo,
}: {
  href: string;
  title: string;
  description: string;
  photo?: Photo;
}) {
  const image = photo ?? assignedPhoto(href);
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-t-[1.75rem] border border-border bg-white card-shadow transition hover:shadow-[var(--shadow-lift)]"
    >
      {image && (
        <div className="relative aspect-[16/10] overflow-hidden bg-cream">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <span aria-hidden="true" className="lock-tab absolute bottom-0 right-0 h-7 w-7" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-lg font-semibold leading-snug text-heading group-hover:text-accent">{title}</h3>
        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-body">{description}</p>
        <span className="font-ui mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
          Read more
          <svg className="h-3 w-3 -rotate-90" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2 4 L6 8 L10 4" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
