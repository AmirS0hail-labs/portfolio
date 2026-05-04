/**
 * JSON-LD structured data builder for SEO.
 * Generates Person schema for search engines and social platforms.
 */

import type { WithContext, Person } from "schema-dts";
import { SITE_NAME, SITE_URL, SOCIAL_LINKS } from "./constants";

/**
 * Builds a JSON-LD Person schema object.
 * Rendered as a <script type="application/ld+json"> in the root layout.
 */
export function buildPersonSchema(): WithContext<Person> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_NAME,
    url: SITE_URL,
    jobTitle: "Software Engineer",
    description:
      "Process-driven software engineer with ~4 years experience building full-stack applications that deliver measurable product outcomes.",
    sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
    knowsAbout: [
      "Software Engineering",
      "React",
      "Ruby on Rails",
      "TypeScript",
      "System Design",
      "Performance Optimization",
      "CI/CD",
    ],
  };
}

/**
 * Safely serializes JSON-LD to prevent XSS in script tags.
 * Escapes < characters that could break out of script context.
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
