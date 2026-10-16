import { PageHero } from "@/components/layout/PageHero";
import { photoFor } from "@/lib/page-photos";
import { CTASection } from "@/components/layout/CTASection";
import { ContentSection, CardGrid, LinkCard } from "@/components/ui/ContentSection";
import { DISPUTE_TYPES } from "@/data/dispute-types";

export default function NotFound() {
  return (
    <>
      <PageHero
        photo={photoFor("/not-found")}
        title="Page not found"
        subtitle="The page you are looking for does not exist or may have been moved. If you need a warranty claim expert witness, explore the resources below or submit an enquiry."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Page not found" }]}
      />

      <ContentSection>
        <h2 className="font-heading text-2xl font-bold text-heading">
          Popular pages
        </h2>
        <p className="mt-2 text-body">
          Find forensic accounting expert witness support for UK M&amp;A disputes.
        </p>
        <div className="mt-8">
          <CardGrid cols={2}>
            <LinkCard
              href="/how-warranty-claims-work"
              title="How warranty claims work"
              description="The complete guide to warranty and indemnity claims in UK M&A disputes."
            />
            <LinkCard
              href="/services"
              title="Expert witness services"
              description="Breach of warranty, completion accounts, earn-outs, locked box, and W&I support."
            />
            {DISPUTE_TYPES.slice(0, 2).map((d) => (
              <LinkCard
                key={d.slug}
                href={d.href}
                title={d.shortTitle}
                description={d.description}
              />
            ))}
          </CardGrid>
        </div>
      </ContentSection>

      <CTASection />
    </>
  );
}
