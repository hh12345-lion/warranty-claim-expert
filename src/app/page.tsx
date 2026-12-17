import Image from "next/image";
import Link from "next/link";
import { CTASection } from "@/components/layout/CTASection";
import { ContentSection, CardGrid, LinkCard, DataTable } from "@/components/ui/ContentSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { InternalLinkSection } from "@/components/seo/InternalLinkSection";
import { UkServiceScope } from "@/components/seo/UkServiceScope";
import { ArchPhoto } from "@/components/brand/Brand";
import { HOMEPAGE_HUB_LINKS } from "@/lib/seo/internalLinks";
import { websiteSchema } from "@/lib/schema";
import { photos } from "@/lib/photos";
import { DISPUTE_TYPES } from "@/data/dispute-types";
import { SERVICES, serviceHref } from "@/data/services";

const MECHANISMS = [
  { label: "Breach of warranty", photo: photos.ladyJustice, href: "/dispute-types/breach-of-warranty" },
  { label: "Completion accounts", photo: photos.addingMachine, href: "/dispute-types/completion-accounts" },
  { label: "Earn-outs", photo: photos.creweWorks, href: "/dispute-types/earn-out-disputes" },
  { label: "Locked box leakage", photo: photos.vaultDoor, href: "/dispute-types/locked-box-disputes" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteSchema()} />

      <section className="relative overflow-hidden bg-section-alt">
        <div className="page-wrap relative grid gap-12 py-12 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-20">
          <div className="lg:col-span-7">
            <h1 className="font-heading text-4xl font-semibold leading-[1.05] text-heading sm:text-5xl lg:text-[3.6rem]">
              Warranty claim expert witnesses for solicitors
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-body md:text-xl">
              When a deal goes wrong, you need forensic accounting expert evidence that withstands M&amp;A
              litigation scrutiny. We connect solicitors and corporate counsel with qualified experts for breach
              of warranty, completion accounts, earn-outs, and locked box disputes.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="font-ui inline-flex min-h-[48px] items-center justify-center rounded-t-full rounded-b-md bg-accent px-8 text-sm font-semibold text-white transition hover:bg-accent-hover"
              >
                Submit enquiry
              </Link>
              <Link
                href="/how-warranty-claims-work"
                className="font-ui inline-flex min-h-[48px] items-center justify-center rounded-md border border-primary/30 px-8 text-sm font-semibold text-primary transition hover:bg-white"
              >
                How warranty claims work
              </Link>
            </div>
          </div>
          <div className="relative lg:col-span-5">
            <span aria-hidden="true" className="arch-frame absolute -inset-x-4 -top-4 bottom-10 hidden border-2 border-slate/25 lg:block" />
            <ArchPhoto photo={photos.lloydsBuilding} priority ratio="aspect-[5/4] lg:aspect-[4/5]" sizes="(min-width: 1024px) 38vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="bg-primary">
        <div className="page-wrap grid grid-cols-2 gap-px py-0 lg:grid-cols-4">
          {MECHANISMS.map((m) => (
            <Link key={m.href} href={m.href} className="group relative block aspect-[4/3] overflow-hidden lg:aspect-[5/4]">
              <Image
                src={m.photo.src}
                alt={m.photo.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover opacity-85 transition duration-500 group-hover:scale-[1.04] group-hover:opacity-100"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
              <span className="font-heading absolute bottom-4 left-4 right-4 text-base font-semibold text-white sm:text-lg">
                {m.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <ContentSection>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <UkServiceScope />
          </div>
          <aside className="lg:col-span-5">
            <div className="overflow-hidden rounded-t-[2rem] border border-border bg-white card-shadow">
              <div className="relative aspect-[16/9]">
                <Image src={photos.royalCourts.src} alt={photos.royalCourts.alt} fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
              </div>
              <div className="p-6">
                <p className="font-ui text-xs font-semibold uppercase tracking-[0.16em] text-accent">Case note</p>
                <p className="mt-3 leading-relaxed text-body">
                  Inspired Education v Crombie [2025]: valuation expert evidence fatally undermined by a partial
                  approach and instructions inconsistent with market value definitions. Expert quality is decisive in
                  warranty claim litigation.
                </p>
                <Link
                  href="/guides/inspired-education-crombie-2025"
                  className="font-ui mt-4 inline-block text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  Read the case analysis
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </ContentSection>

      <ContentSection alt>
        <h2 className="font-heading text-2xl font-semibold text-heading sm:text-3xl">Four M&amp;A dispute types we cover</h2>
        <p className="mt-4 max-w-3xl text-lg text-body">
          Post-acquisition disputes fall into four distinct mechanisms. Each requires specialised forensic accounting
          expert evidence.
        </p>
        <div className="mt-10">
          <CardGrid cols={4}>
            {DISPUTE_TYPES.map((d) => (
              <LinkCard key={d.slug} href={d.href} title={d.shortTitle} description={d.description} />
            ))}
          </CardGrid>
        </div>
      </ContentSection>

      <ContentSection>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-heading sm:text-3xl">Expert witness services</h2>
            <p className="mt-4 max-w-3xl text-lg text-body">
              Full-service forensic accounting expert witness support for every stage of M&amp;A dispute resolution.
            </p>
          </div>
          <Link href="/services" className="font-ui text-sm font-semibold text-accent hover:text-accent-hover">
            View all services
          </Link>
        </div>
        <div className="mt-10">
          <CardGrid cols={4}>
            {SERVICES.map((s) => (
              <LinkCard key={s.slug} href={serviceHref(s.slug)} title={s.title} description={s.description} />
            ))}
          </CardGrid>
        </div>
      </ContentSection>

      <section className="relative overflow-hidden bg-primary py-14 md:py-20">
        <div className="page-wrap grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-5">
            <ArchPhoto photo={photos.lloydsAtrium} ratio="aspect-[4/5]" tab="left" sizes="(min-width: 1024px) 34vw, 100vw" />
          </div>
          <div className="min-w-0 lg:col-span-7">
            <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">
              Key facts: M&amp;A disputes and expert evidence
            </h2>
            <div className="mt-8 overflow-hidden rounded-t-2xl bg-white">
              <DataTable
                headers={["Fact", "Figure", "Source"]}
                rows={[
                  ["Breach of warranty claims", "Increasing, buoyant deals market", "Quantuma / Law Society Scotland"],
                  ["W&I insurance adoption UK", "High, market standard for larger deals", "Industry practice"],
                  // Previously: ["W&I insurer as claimant", "Common, subrogation against seller", "Standard W&I terms"],
                  ["W&I insurer involved", "Common: the buyer claims against the insurer", "Standard W&I terms"],
                  ["ICAEW expert determination", "Most common resolution for completion accounts", "SPA standard clause"],
                  ["Key 2025 case", "Inspired Education v Crombie [2025] EWHC 1236", "High Court (Ch)"],
                  ["Expert evidence standard", "CPR Part 35", "Civil Procedure Rules"],
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <ContentSection>
        <InternalLinkSection title="Warranty claim expert witness resources" links={HOMEPAGE_HUB_LINKS} />
      </ContentSection>

      <CTASection />
    </>
  );
}
