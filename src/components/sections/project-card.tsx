/**
 * ProjectCard — Displays a project with thumbnail, description, tech stack, and links.
 *
 * Used on the Work page. Features abstract CSS art thumbnail above the content.
 * Shows GitHub and demo links when available.
 */

import { Badge } from "@/components/ui/badge";
import { ProjectThumbnail } from "@/components/ui/project-thumbnail";
import type { Project } from "@/types";

export function ProjectCard({ name, description, tech, github, demo }: Project) {
  return (
    <div className="group rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-accent-500/30 dark:hover:border-accent-500/20">
      {/* Abstract art thumbnail */}
      <ProjectThumbnail name={name} />

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
            {name}
          </h3>
          <div className="flex gap-3 shrink-0 ml-3">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
                aria-label={`${name} GitHub repository`}
              >
                GitHub ↗
              </a>
            )}
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
                aria-label={`${name} live demo`}
              >
                Demo ↗
              </a>
            )}
          </div>
        </div>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
          {description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <Badge key={t} label={t} />
          ))}
        </div>
      </div>
    </div>
  );
}
