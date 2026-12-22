import type { Metadata } from "next";
import "./globals.css";
import "@fontsource/geist";
import "@fontsource/geist-mono";
import "@fontsource/jetbrains-mono";
import { Nav } from "@/components/nav";
import { CustomCursor } from "@/components/custom-cursor";
import { ScrollProgress } from "@/components/scroll-progress";
import { siteConfig } from "@/lib/site.config";
import { siteData } from "@/content/site-data";

export const metadata: Metadata = {
  title: `${siteData.fullName} — ${siteData.brand}`,
  description: siteData.bio,
  openGraph: {
    title: `${siteData.fullName} — ${siteData.brand}`,
    description: siteData.bio,
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="dark">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
        {/* Premium Grain/Noise Overlay - Fixed, pointer-events-none, z-index layer */}
        <div 
          className="fixed inset-0 pointer-events-none z-[60] opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
        <ScrollProgress />
        <CustomCursor />
        <Nav />
        {children}
      </body>
    </html>
  );
}
