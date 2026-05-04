/**
 * Timeline — Vertical execution timeline for case study process phases.
 *
 * Renders a vertical line with phase markers showing the progression
 * of a project from discovery through deployment.
 *
 * @example
 * <Timeline events={[
 *   { phase: "Discovery", duration: "Week 1-2", description: "User research..." },
 *   { phase: "Design", duration: "Week 3", description: "Architecture..." },
 * ]} />
 */

import type { TimelineEvent } from "@/types";

interface TimelineProps {
  /** Ordered list of timeline phases */
  events: TimelineEvent[];
}

export function Timeline({ events }: TimelineProps) {
  return (
    <div className="my-8" role="list" aria-label="Project timeline">
      <div className="relative border-l-2 border-neutral-200 dark:border-neutral-700 ml-3">
        {events.map((event, index) => (
          <div key={index} className="relative pl-8 pb-8 last:pb-0" role="listitem">
            {/* Timeline dot */}
            <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-950" />

            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {event.phase}
                </h4>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  {event.duration}
                </span>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
