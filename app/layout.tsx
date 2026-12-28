import type { Metadata } from "next";
import "./globals.css";
import "./home.css";
import "@fontsource/geist";
import "@fontsource/geist-mono";
import "@fontsource/jetbrains-mono";
import "@fontsource/anton";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { siteConfig } from "@/lib/site.config";
import { siteData } from "@/content/site-data";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_NAME, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteData.url),
  ...pageMetadata('/', HOME_TITLE, HOME_DESCRIPTION),
  // le canonical se déclare page par page
  alternates: undefined,
  applicationName: SITE_NAME,
  authors: [{ name: siteData.fullName, url: siteData.url }],
  creator: siteData.fullName,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="dark">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
        <ScrollProgress />
        <Nav />
        {children}
      </body>
    </html>
  );
}
