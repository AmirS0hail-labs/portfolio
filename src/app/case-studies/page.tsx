/**
 * Case Studies Index — Lists all case studies as clickable cards.
 *
 * Pulls metadata from lib/constants.ts. Each card links to the detail page.
 * Sorted by date (newest first).
 */

import type { Metadata } from "next";
import { CaseStudyCard } from "@/components/sections/case-study-card";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { CASE_STUDIES } from "@/lib/constants";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Case Studies",
  description:
    "Deep dives into engineering projects with measurable impact — architecture decisions, trade-offs, and results.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  // Sort newest first
  const sorted = [...CASE_STUDIES].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-3">
          Case Studies
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl">
          Deep dives into engineering projects — covering the full process from discovery to
          measurement, with architecture decisions, trade-offs, and measurable outcomes.
        </p>
      </header>

      <div className="space-y-6">
        {sorted.map((cs, i) => (
          <AnimateOnScroll key={cs.slug} stagger={((i % 6) + 1) as 1 | 2 | 3 | 4 | 5 | 6}>
            <CaseStudyCard
              title={cs.title}
              summary={cs.summary}
              slug={cs.slug}
              metrics={cs.metrics}
              tags={cs.tags}
            />
          </AnimateOnScroll>
        ))}
      </div>
    </div>
  );
}
