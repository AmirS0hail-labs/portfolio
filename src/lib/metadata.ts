/**
 * Shared metadata helpers for generating per-page SEO metadata.
 * Uses Next.js Metadata API conventions.
 */

import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, SITE_DESCRIPTION } from "./constants";

interface PageMetadataOptions {
  /** Page title (appended to site name) */
  title?: string;
  /** Page description for meta tag */
  description?: string;
  /** Canonical path (relative to site URL), e.g. "/about" */
  path?: string;
  /** OG image path relative to public, defaults to /og-image.png */
  ogImage?: string;
}

/**
 * Generates a Next.js Metadata object for a page.
 * Merges page-specific values with site-wide defaults.
 *
 * @example
 * export const metadata = createPageMetadata({
 *   title: "About",
 *   description: "Learn about Amir Sohail",
 *   path: "/about",
 * });
 */
export function createPageMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "",
  ogImage = "/og-image.png",
}: PageMetadataOptions = {}): Metadata {
  const pageTitle = title ? `${title} — ${SITE_NAME}` : SITE_NAME;
  const canonicalUrl = `${SITE_URL}${path}`;

  return {
    title: pageTitle,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
