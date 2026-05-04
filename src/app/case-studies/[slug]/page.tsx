/**
 * Case Study Detail — Dynamic page that loads MDX content by slug.
 *
 * Uses generateStaticParams() for static generation of all case study pages.
 * generateMetadata() provides per-page SEO metadata.
 * MDX content is dynamically imported from src/content/case-studies/.
 */

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CaseStudyLayout } from "@/components/sections/case-study-layout";
import { getCaseStudyBySlug, getAllCaseStudySlugs } from "@/lib/case-studies";
import { createPageMetadata } from "@/lib/metadata";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-render all known case study slugs at build time. */
export async function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

/** Generate per-page metadata for SEO. */
export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) return {};

  return createPageMetadata({
    title: cs.title,
    description: cs.summary,
    path: `/case-studies/${cs.slug}`,
  });
}

/**
 * Dynamically import the MDX component for a given slug.
 * Returns null if the MDX file doesn't exist.
 */
async function loadMDXContent(slug: string) {
  try {
    // Dynamic import from the content directory
    const mod = await import(`@/content/case-studies/${slug}.mdx`);
    return mod.default;
  } catch {
    return null;
  }
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const MDXContent = await loadMDXContent(slug);
  if (!MDXContent) notFound();

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <CaseStudyLayout
        title={cs.title}
        role={cs.role}
        timeline={cs.timeline}
        tags={cs.tags}
        metrics={cs.metrics}
      >
        <MDXContent />
      </CaseStudyLayout>
    </div>
  );
}
