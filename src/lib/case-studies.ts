/**
 * Case study data loader.
 * Provides helper functions to retrieve case study metadata from constants.
 * MDX content is loaded dynamically via Next.js dynamic imports in the page component.
 */

import { CASE_STUDIES } from "./constants";
import type { CaseStudy } from "@/types";

/**
 * Returns all case study metadata entries.
 * Used by the case studies index page and for generating static params.
 */
export function getAllCaseStudies(): CaseStudy[] {
  return CASE_STUDIES;
}

/**
 * Returns a single case study by slug, or undefined if not found.
 * Used by the dynamic [slug] page for metadata generation.
 */
export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((cs) => cs.slug === slug);
}

/**
 * Returns all valid slugs for static generation.
 * Used by generateStaticParams() in the case study detail page.
 */
export function getAllCaseStudySlugs(): string[] {
  return CASE_STUDIES.map((cs) => cs.slug);
}
