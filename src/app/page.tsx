/**
 * Home page — Landing page with Split Hero, Impact Grid, and Featured Case Studies.
 *
 * Statically generated at build time (no dynamic data fetching).
 * The SplitHero renders full-bleed; subsequent sections are constrained to max-w-5xl.
 */

import type { Metadata } from "next";
import { SplitHero } from "@/components/sections/split-hero";
import { ImpactGrid } from "@/components/sections/impact-grid";
import { CaseStudyCard } from "@/components/sections/case-study-card";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import {
  HERO_HEADLINE,
  HERO_SUBHEADLINE,
  IMPACT_METRICS,
  CASE_STUDIES,
} from "@/lib/constants";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* Hero — full-bleed split-personality section */}
      <SplitHero
        headline={HERO_HEADLINE}
        subheadline={HERO_SUBHEADLINE}
        ctas={[
          { label: "View Case Studies", href: "/case-studies", variant: "primary" },
          {
            label: "Download Resume",
            href: "/resume.pdf",
            variant: "secondary",
            download: "Amir_Sohail_Resume.pdf",
          },
        ]}
      />

      {/* Constrained content below the hero */}
      <div className="mx-auto max-w-5xl px-6 py-16">
        {/* Impact metrics — 3-column grid with key numbers */}
        <AnimateOnScroll>
          <ImpactGrid metrics={IMPACT_METRICS} />
        </AnimateOnScroll>

        {/* Featured case studies */}
        <section className="py-12" aria-label="Featured case studies">
          <AnimateOnScroll>
            <h2 className="font-display text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-8 uppercase tracking-wider text-center">
              Featured Case Studies
            </h2>
          </AnimateOnScroll>
          <div className="space-y-6">
            {CASE_STUDIES.map((cs, i) => (
              <AnimateOnScroll key={cs.slug} stagger={(i + 1) as 1 | 2 | 3 | 4 | 5 | 6}>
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
        </section>
      </div>
    </>
  );
}
