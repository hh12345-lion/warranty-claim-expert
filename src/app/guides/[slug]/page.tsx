import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/layout/CTASection";
import { ContentSection, FAQList, Prose } from "@/components/ui/ContentSection";
import { GuideBlockView } from "@/components/ui/GuideBlocks";
import { GUIDES, getGuide } from "@/data/guides";
import { JsonLd } from "@/components/seo/JsonLd";
import { InternalLinkSection } from "@/components/seo/InternalLinkSection";
import { getGuideRelatedLinks } from "@/lib/seo/internalLinks";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { photoFor } from "@/lib/page-photos";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return createMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/guides/${slug}`,
  });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Guides", href: "/guides" },
            { name: guide.title, href: `/guides/${slug}` },
          ]),
          articleSchema({
            title: guide.h1,
            description: guide.description,
            url: `/guides/${slug}`,
            datePublished: guide.published,
          }),
          ...(guide.faqs?.length ? [faqSchema(guide.faqs)] : []),
        ]}
      />
      <PageHero
        photo={photoFor(`/guides/${slug}`)}
        title={guide.h1}
        subtitle={guide.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: guide.title },
        ]}
      />
      <ContentSection>
        <Prose>
          {guide.sections.map((section) => (
            <div key={section.heading}>
              <h2>{section.heading}</h2>
              {section.content.map((block, i) => (
                <GuideBlockView key={i} block={block} />
              ))}
            </div>
          ))}
          {guide.faqs && guide.faqs.length > 0 && (
            <div>
              <h2>Frequently asked questions</h2>
              <div className="mt-6">
                <FAQList faqs={guide.faqs} />
              </div>
            </div>
          )}
        </Prose>
        <InternalLinkSection links={getGuideRelatedLinks(slug)} />
      </ContentSection>
      <CTASection />
    </>
  );
}
