import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ScrollProgress } from "@/components/scroll-progress";
import { SmoothScroll } from "@/components/smooth-scroll";
import { WebMcpTools } from "@/components/webmcp-tools";
import { assetPath } from "@/lib/assets";
import { organizationSchema, siteConfig, websiteSchema } from "@/lib/seo";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "RankAndCare | Healthcare SEO, Website Maintenance and AI Automation",
    template: "%s | RankAndCare",
  },
  description: siteConfig.description,
  applicationName: "RankAndCare",
  authors: [{ name: "RankAndCare" }],
  icons: {
    icon: assetPath("/favicon.ico"),
  },
  openGraph: {
    title: "RankAndCare | Digital Growth Partner for Healthcare Businesses",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "RankAndCare",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RankAndCare | Digital Growth Partner for Healthcare Businesses",
    description: siteConfig.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationSchema(), websiteSchema()]),
          }}
        />
        <SmoothScroll />
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <WebMcpTools />
        <Footer />
      </body>
    </html>
  );
}
