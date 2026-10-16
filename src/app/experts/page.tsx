import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/layout/CTASection";
import { ContentSection } from "@/components/ui/ContentSection";
import { InternalLinkSection } from "@/components/seo/InternalLinkSection";
import { EXPERT_PROFILES } from "@/data/experts";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { photoFor } from "@/lib/page-photos";

export const metadata = createMetadata({
  title: "Warranty Claim Expert Witness Profiles UK | Forensic Accountants",
  description:
    "The forensic accounting and valuation disciplines we match to M&A warranty claims: warranty loss, completion accounts, earn-outs, locked box leakage, valuation and W&I insurance.",
  path: "/experts",
});

export default function ExpertsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Expert Profiles", href: "/experts" },
          ]),
        ]}
      />
      <PageHero
        photo={photoFor("/experts")}
        title="Warranty Claim Expert Witnesses UK"
        subtitle="The forensic accounting and valuation disciplines we match to UK M&A warranty claims and post-acquisition disputes."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Expert Profiles" },
        ]}
      />
      <ContentSection>
        <p className="mb-10 max-w-3xl text-lg text-body">
          Each enquiry is matched to an expert whose discipline fits the mechanism in dispute. The profiles below
          describe the kinds of expert we work with; the individual expert, their CV and their conflict position are
          confirmed with you before instruction.
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EXPERT_PROFILES.map((profile) => (
            <div key={profile.title} className="flex flex-col rounded-t-[1.75rem] border border-border bg-white p-7 card-shadow">
              <span aria-hidden="true" className="lock-tab mb-5 block h-8 w-8" />
              <p className="font-ui text-xs font-semibold uppercase tracking-[0.14em] text-accent">{profile.focus}</p>
              <h2 className="font-heading mt-2 text-xl font-semibold text-heading">{profile.title}</h2>
              <p className="mt-3 leading-relaxed text-body">{profile.description}</p>
            </div>
          ))}
        </div>
        <InternalLinkSection
          links={[
            { href: "/qualifications", label: "Expert Witness Qualifications" },
            { href: "/how-to-instruct", label: "How to Instruct an Expert" },
            { href: "/fees", label: "Expert Witness Fees" },
            { href: "/contact", label: "Contact" },
          ]}
        />
      </ContentSection>
      <CTASection />
    </>
  );
}
