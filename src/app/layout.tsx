import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieConsentProvider } from "@/components/cookie-consent/CookieConsentProvider";
import { CookieBanner } from "@/components/cookie-consent/CookieBanner";
import { ConsentModeScript } from "@/components/layout/ConsentModeScript";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  organizationSchema,
  professionalServiceSchema,
} from "@/lib/schema";
import { createMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

// Self-hosted latin subsets of the brand typefaces. Sora sets headings; body text uses Optima where installed,
// with Belleza (a humanist face in the same spirit) loaded for everyone else.
const sora = localFont({
  src: [{ path: "./fonts/sora.woff2", weight: "100 800", style: "normal" }],
  variable: "--font-sora",
  display: "swap",
});

const belleza = localFont({
  src: [{ path: "./fonts/belleza.woff2", weight: "400", style: "normal" }],
  variable: "--font-belleza",
  display: "swap",
});

export const viewport = {
  themeColor: "#1A243D",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = createMetadata({
  title:
    "Warranty Claim Expert Witness | M&A Disputes, Completion Accounts & Earn-Outs",
  description:
    "Find a qualified warranty claim expert witness. Forensic accountants for breach of warranty, completion accounts, earn-out disputes, locked box claims, and SPA litigation.",
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${belleza.variable} h-full`}
    >
      <head>
        <ConsentModeScript />
      </head>
      <body className="flex min-h-full flex-col antialiased">
        <CookieConsentProvider>
          <JsonLd data={[organizationSchema(), professionalServiceSchema()]} />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CookieBanner />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
