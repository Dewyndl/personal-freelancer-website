import type { Metadata } from "next";
import "./globals.css";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.role}`, template: `%s | ${site.name}` },
  description: "Independent product engineering for clear, fast web products.",
  openGraph: { type: "website", siteName: site.name, title: `${site.name} — ${site.role}`, description: "Independent product engineering for clear, fast web products.", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alex Morgan — Independent product engineer" }] },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.role}`, description: "Independent product engineering for clear, fast web products.", images: ["/opengraph-image"] }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a>{children}<AnalyticsConsent /></body></html>;
}
