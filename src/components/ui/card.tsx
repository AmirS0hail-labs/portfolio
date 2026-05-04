/**
 * Card — Base wrapper component for content cards.
 *
 * Provides consistent padding, border, and background.
 * Used as a building block for MetricCard, CaseStudyCard, ProjectCard, etc.
 *
 * @example
 * <Card>
 *   <h3>Title</h3>
 *   <p>Description</p>
 * </Card>
 */

import type { ReactNode } from "react";

interface CardProps {
  /** Card content */
  children: ReactNode;
  /** Additional CSS classes */
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-accent-500/30 dark:hover:border-accent-500/20 ${className}`}
    >
      {children}
    </div>
  );
}
