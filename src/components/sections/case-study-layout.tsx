/**
 * CaseStudyLayout — Template wrapper for individual case study pages.
 *
 * Provides a consistent structure around MDX content:
 * - Back link to case studies index
 * - Title, role, timeline, and tags header
 * - Key metrics bar
 * - MDX content area (children)
 *
 * @example
 * <CaseStudyLayout
 *   title="Subscription Refactor"
 *   role="Lead Engineer"
 *   timeline="8 weeks"
 *   tags={["Rails", "React"]}
 *   metrics={[...]}
 * >
 *   <SubscriptionRefactorMDX />
 * </CaseStudyLayout>
 */

import type { ReactNode } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Metric } from "@/types";

interface CaseStudyLayoutProps {
  /** Case study title */
  title: string;
  /** Role during the project */
  role: string;
  /** Duration or timeframe */
  timeline: string;
  /** Technology tags */
  tags: string[];
  /** Key impact metrics */
  metrics: Metric[];
  /** MDX content */
  children: ReactNode;
}

export function CaseStudyLayout({
  title,
  role,
  timeline,
  tags,
  metrics,
  children,
}: CaseStudyLayoutProps) {
  return (
    <article className="max-w-3xl mx-auto">
      {/* Back navigation */}
      <Link
        href="/case-studies"
        className="inline-flex items-center text-sm text-neutral-500 dark:text-neutral-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors mb-8"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mr-1"
          aria-hidden="true"
        >
          <path d="m12 19-7-7 7-7" />
          <path d="M19 12H5" />
        </svg>
        Back to Case Studies
      </Link>

      {/* Header */}
      <header className="mb-10 border-l-4 border-l-accent-500 pl-6">
        <h1 className="font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-3">
          {title}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-500 dark:text-neutral-400 mb-4">
          <span>{role}</span>
          <span aria-hidden="true">·</span>
          <span>{timeline}</span>
        </div>
        <div className="flex flex-wrap gap-1.5 mb-6">
          {tags.map((tag) => (
            <Badge key={tag} label={tag} />
          ))}
        </div>

        {/* Key metrics bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900">
          {metrics.map((m) => (
            <div key={m.label}>
              <p className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                {m.value}
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </header>

      {/* MDX content */}
      <div className="prose-neutral">{children}</div>
    </article>
  );
}
