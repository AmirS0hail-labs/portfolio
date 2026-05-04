/**
 * ImpactGrid — Responsive grid displaying 3 key impact metrics.
 *
 * Renders a section heading ("Impact") and a 3-column grid of MetricCards.
 * Falls back to single column on mobile.
 *
 * @example
 * <ImpactGrid metrics={IMPACT_METRICS} />
 */

import { MetricCard } from "./metric-card";
import type { Metric } from "@/types";

interface ImpactGridProps {
  /** Array of metrics to display (typically 3) */
  metrics: Metric[];
}

export function ImpactGrid({ metrics }: ImpactGridProps) {
  return (
    <section className="py-12" aria-label="Impact highlights">
      <h2 className="font-display text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-6">
        Impact
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>
    </section>
  );
}
