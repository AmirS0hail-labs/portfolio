/**
 * CaseStudyCard — Card component for the case studies index page.
 *
 * Displays title, summary, key metrics, and tech tags.
 * Entire card is clickable and links to the detail page.
 *
 * @example
 * <CaseStudyCard
 *   title="Subscription Refactor"
 *   summary="Redesigned billing system..."
 *   slug="subscription-refactor"
 *   metrics={[{ value: "+22%", label: "Retention", description: "..." }]}
 *   tags={["Rails", "React"]}
 * />
 */

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Metric } from "@/types";

interface CaseStudyCardProps {
  title: string;
  summary: string;
  slug: string;
  metrics: Metric[];
  tags: string[];
}

export function CaseStudyCard({ title, summary, slug, metrics, tags }: CaseStudyCardProps) {
  return (
    <Link href={`/case-studies/${slug}`} className="block group">
      <Card className="relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        {/* Top accent gradient bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-700 via-accent-500 to-accent-400" />

        <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
          {title}
        </h3>
        <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-4">
          {summary}
        </p>

        {/* Inline metrics */}
        <div className="flex flex-wrap gap-4 mb-4">
          {metrics.map((m) => (
            <div key={m.label} className="text-sm">
              <span className="font-semibold text-accent-600 dark:text-accent-400">
                {m.value}
              </span>{" "}
              <span className="text-neutral-500 dark:text-neutral-400">{m.label}</span>
            </div>
          ))}
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Badge key={tag} label={tag} />
          ))}
        </div>
      </Card>
    </Link>
  );
}
