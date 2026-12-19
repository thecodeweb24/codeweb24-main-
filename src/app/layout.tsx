import { DM_Serif_Display, Manrope } from "next/font/google";
import type { Metadata } from "next";
import { absoluteUrl, isPreviewDeployment, metadataBase, siteOrigin } from "@/data/seo";
import "./globals.css";

const display = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const siteName = "CODEWEB24";
const siteDescription =
  "CODEWEB24 designs and develops custom websites, e-commerce experiences, and web applications for businesses in Ahmedabad, Gujarat, across India, and worldwide.";
const homeUrl = absoluteUrl("/");
const logoUrl = absoluteUrl("/codeweb24-logo.png");

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "Web & Software Development in Ahmedabad | CODEWEB24",
    template: "%s | CODEWEB24",
  },
  description: siteDescription,
  alternates: homeUrl ? { canonical: homeUrl } : undefined,
  robots: isPreviewDeployment
    ? { index: false, follow: false }
    : { index: true, follow: true },
  verification: {
    google: "J2-hJlZOhWR_r8Qno1Icr3FNJGX5aSG62biy2Y3fQSo",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName,
    title: "Web & Software Development in Ahmedabad | CODEWEB24",
    description: siteDescription,
    url: homeUrl,
    images: logoUrl ? [{ url: logoUrl, alt: "CODEWEB24 logo" }] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: "Web & Software Development in Ahmedabad | CODEWEB24",
    description: siteDescription,
    images: logoUrl ? [logoUrl] : undefined,
  },
};

const structuredData = siteOrigin
  ? {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": `${siteOrigin}/#organization`,
          name: siteName,
          url: siteOrigin,
          logo: logoUrl,
          email: "thecodeweb24@gmail.com",
          telephone: "+917567490201",
          description: siteDescription,
        },
        {
          "@type": "WebSite",
          "@id": `${siteOrigin}/#website`,
          url: siteOrigin,
          name: siteName,
          publisher: { "@id": `${siteOrigin}/#organization` },
          inLanguage: "en",
        },
        {
          "@type": "WebPage",
          "@id": `${siteOrigin}/#webpage`,
          url: siteOrigin,
          name: "Web & Software Development in Ahmedabad | CODEWEB24",
          isPartOf: { "@id": `${siteOrigin}/#website` },
          about: { "@id": `${siteOrigin}/#organization` },
          inLanguage: "en",
        },
      ],
    }
  : null;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${display.variable} ${bodyFont.variable} antialiased`}>
        {structuredData && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          />
        )}
        {children}
      </body>
    </html>
  );
}
