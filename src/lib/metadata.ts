import type { Metadata } from "next";
import { fitDescription, fitTitle } from "@/lib/fit";
import { SITE_URL, SITE_NAME } from "./site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  nofollow?: boolean;
};

export function createMetadata({
  title,
  description,
  path,
  noindex = false,
  nofollow = false,
}: PageMeta): Metadata {
  const url = `${SITE_URL}${path}`;

  // "Page | Brand" when it fits in 60 characters, otherwise shortened at a natural break (never mid-word);
  // absolute, so a layout template cannot add the brand a second time. Descriptions fitted to 110–155.
  title = fitTitle(title, "fit");
  description = fitDescription(description);
  return {
    title: { absolute: title },
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
      languages: {
        en: url,
        "x-default": url,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en",
      type: "website",
      images: [{ url: "/brand/og.png", width: 1200, height: 630, alt: "Warranty Claim Expert" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/brand/og.png"],
    },
    robots: {
      index: !noindex,
      follow: !nofollow,
      googleBot: {
        index: !noindex,
        follow: !nofollow,
      },
    },
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
  };
}
