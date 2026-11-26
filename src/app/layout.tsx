import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { Backdrop } from "@/components/Backdrop";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { PrivacyRibbon } from "@/components/PrivacyRibbon";
import { getPublishedPosts } from "@/lib/blog-data";
import { COUNTS } from "@/lib/calculators/data";
import { buildSearchIndex } from "@/lib/search-index";
import { BASE_OPEN_GRAPH, siteJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "thedigitalwit: media buying agency and free advertising tools",
    template: "%s · thedigitalwit",
  },
  description: `Media and advertising agency for programmatic, social, CTV, retail media, DOOH and earned media, led by AI, data and audience behaviour. Plus ${COUNTS.total} free KPI calculators and planning tools.`,
  openGraph: BASE_OPEN_GRAPH,
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only z-[60] bg-red px-4 py-2 font-display font-semibold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <JsonLd data={siteJsonLd()} />
        <Backdrop />
        <AuthProvider>
          <Header searchIndex={buildSearchIndex(await getPublishedPosts())} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </AuthProvider>
        <PrivacyRibbon />
      </body>
    </html>
  );
}
