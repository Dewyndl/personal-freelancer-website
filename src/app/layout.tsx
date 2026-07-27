import type { Metadata } from "next";
import "./globals.css";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.role}`, template: `%s | ${site.name}` },
  description: "Independent product engineering for clear, fast web products.",
  openGraph: { type: "website", siteName: site.name, title: `${site.name} — ${site.role}`, description: "Independent product engineering for clear, fast web products." }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<AnalyticsConsent /></body></html>;
}
