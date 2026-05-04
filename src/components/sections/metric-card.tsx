/**
 * MetricCard — Displays a single impact metric with value, label, and description.
 *
 * Used inside ImpactGrid and on case study pages.
 * The value is rendered large and bold for scanability.
 *
 * @example
 * <MetricCard value="+22%" label="Retention" description="Subscription refactor improved..." />
 */

import { Card } from "@/components/ui/card";
import type { Metric } from "@/types";

export function MetricCard({ value, label, description }: Metric) {
  return (
    <Card className="border-l-2 border-l-accent-500">
      <p className="text-3xl font-bold text-accent-600 dark:text-accent-400 mb-1">{value}</p>
      <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-2">
        {label}
      </p>
      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{description}</p>
    </Card>
  );
}
