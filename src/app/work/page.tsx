/**
 * Work / Projects page — Lists open source and professional projects.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/sections/project-card";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { PROJECTS } from "@/lib/constants";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Work",
  description: "Selected projects and open source work by Amir Sohail.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-3">
          Work
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl">
          Selected projects — both professional and open source. For deeper process and
          impact stories, see the{" "}
          <Link
            href="/case-studies"
            className="text-accent-700 dark:text-accent-400 underline underline-offset-4 hover:text-accent-600 dark:hover:text-accent-300 transition-colors"
          >
            case studies
          </Link>
          .
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project, i) => (
          <AnimateOnScroll key={project.name} stagger={((i % 6) + 1) as 1 | 2 | 3 | 4 | 5 | 6}>
            <ProjectCard {...project} />
          </AnimateOnScroll>
        ))}
      </div>
    </div>
  );
}
