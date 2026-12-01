import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Outfit } from "next/font/google";
import "./globals.css";
import { getSettings } from "@/lib/data";
import { SITE_URL } from "@/lib/utils";
import { cleanTitle } from "@/lib/seo-text";
import { parseHeadCode } from "@/lib/head-code";

// Variable fonts: one file each covers every weight
const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"], display: "swap" });
const body = Outfit({ variable: "--font-body", subsets: ["latin"], display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  // Verification and other <meta name> tags pasted in Admin > Tracking > "Code in <head>"
  const pasted = parseHeadCode(s.scripts.headCode).named;
  const google = s.seo.googleVerification || pasted["google-site-verification"] || undefined;
  delete pasted["google-site-verification"];
  return {
    metadataBase: new URL(SITE_URL),
    // Every page sets its own complete title; the site name is never appended after a separator
    title: { default: cleanTitle(s.seo.defaultTitle, s.siteName) || s.siteName, template: "%s" },
    description: s.seo.defaultDescription,
    applicationName: s.siteName,
    authors: [{ name: s.siteName, url: SITE_URL }],
    creator: s.siteName,
    publisher: s.siteName,
    formatDetection: { telephone: false, email: false, address: false },
    icons: s.favicon ? { icon: s.favicon, apple: s.favicon } : undefined,
    verification: {
      google,
      other: s.seo.bingVerification ? { "msvalidate.01": s.seo.bingVerification } : undefined,
    },
    other: Object.keys(pasted).length ? pasted : undefined,
    alternates: { types: { "application/rss+xml": `${SITE_URL}/feed.xml` } },
  };
}

export const viewport: Viewport = {
  themeColor: "#0b0b0f",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const { metas, links } = parseHeadCode(s.scripts.headCode);
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`} data-scroll-behavior="smooth">
      <head>
        {/* Other pasted head tags (property metas, links) go into the real <head> */}
        {metas.map((m, i) => <meta key={`m${i}`} {...m} />)}
        {links.map((l, i) => <link key={`l${i}`} {...l} />)}
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
