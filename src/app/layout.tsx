import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "@/styles/globals.css";
import { SkipNav } from "@/components/layout/skip-nav";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { buildPersonSchema, serializeJsonLd } from "@/lib/schema";
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from "@/lib/constants";

/**
 * Load Inter (body), Space Grotesk (display/headings), and JetBrains Mono (code).
 * Self-hosted via next/font, zero layout shift, optimal loading.
 */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

/** Site-wide metadata — overridden per page via generateMetadata(). */
export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * Root layout — wraps all pages with shared structure:
 * - Fonts (Inter + JetBrains Mono)
 * - Skip navigation for accessibility
 * - Header with navigation + dark mode
 * - Main content area with landmark role
 * - Footer with social links
 * - JSON-LD Person schema for SEO
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personSchema = buildPersonSchema();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans antialiased">
        <SkipNav />
        <Header />
        {/* Children render here — home page hero breaks out full-width,
            inner pages are wrapped in max-w-5xl via their own containers */}
        <main id="main-content" role="main">
          {children}
        </main>
        <Footer />

        {/* JSON-LD Person structured data for search engines */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(personSchema) }}
        />
      </body>
    </html>
  );
}
