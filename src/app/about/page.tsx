/**
 * About page — Professional narrative, skills, leadership signals, and resume download.
 */

import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimateOnScroll } from "@/components/ui/animate-on-scroll";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Software engineer with ~4 years experience building full-stack applications. Focused on process, measurable impact, and engineering craftsmanship.",
  path: "/about",
});

const skills = {
  "Languages & Frameworks": [
    "Ruby on Rails",
    "React",
    "TypeScript",
    "JavaScript",
    "Python",
    "Django",
    "Next.js",
  ],
  "Infrastructure & Tooling": [
    "Docker",
    "AWS",
    "CI/CD",
    "GitHub Actions",
    "Jenkins",
    "PostgreSQL",
    "Redis",
  ],
  "Practices & Methods": [
    "System Design",
    "Code Review",
    "A/B Testing",
    "Performance Optimization",
    "Agile/Scrum",
    "Technical Writing",
  ],
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-3">
          About
        </h1>
      </header>

      {/* Professional narrative */}
      <AnimateOnScroll>
        <section className="max-w-3xl mb-12">
          <p className="text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed mb-4">
            I&apos;m a software engineer with roughly four years of experience building full-stack
            applications. My work centers on a belief that great engineering is great
            process — structured discovery, deliberate architecture decisions, and disciplined
            execution lead to products that measurably improve.
          </p>
          <p className="text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed mb-4">
            I&apos;ve worked across the stack — from Ruby on Rails APIs to React frontends —
            with a focus on systems that serve real user needs. My strongest contributions come
            at the intersection of engineering and product: framing technical work around
            business outcomes, making pragmatic trade-offs, and shipping iteratively with data
            guiding each step.
          </p>
          <p className="text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed mb-4">
            I care about the craft: clean code, thoughtful architecture, performance, accessibility,
            and developer experience. I also care about the people: mentoring interns, running
            productive code reviews, and building trust with cross-functional partners through
            clear communication.
          </p>
        </section>
      </AnimateOnScroll>

      {/* Skills */}
      <AnimateOnScroll>
        <section className="mb-12" aria-label="Skills">
          <h2 className="font-display text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-6">
            Skills & Technologies
          </h2>
          <div className="space-y-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-2">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <Badge key={skill} label={skill} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </AnimateOnScroll>

      {/* Leadership & mentorship */}
      <AnimateOnScroll>
        <section className="mb-12" aria-label="Leadership signals">
          <h2 className="font-display text-2xl font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Leadership & Mentorship
          </h2>
          <ul className="space-y-3 text-neutral-700 dark:text-neutral-300">
            <li className="flex items-start gap-2">
              <span className="text-accent-500 mt-1" aria-hidden="true">—</span>
              <span>
                Led code review practices on my team — established review guidelines that reduced
                average PR review time by 40% while improving code quality metrics.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-500 mt-1" aria-hidden="true">—</span>
              <span>
                Mentored two engineering interns through structured onboarding and weekly 1:1s —
                both received return offers.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-500 mt-1" aria-hidden="true">—</span>
              <span>
                Participated in client-facing technical calls, translating complex engineering
                constraints into business language for stakeholders.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-500 mt-1" aria-hidden="true">—</span>
              <span>
                Authored RFCs and architecture decision records (ADRs) for major technical
                initiatives, creating institutional knowledge for the team.
              </span>
            </li>
          </ul>
        </section>
      </AnimateOnScroll>

      {/* Resume CTA */}
      <AnimateOnScroll>
        <section className="rounded-xl border border-accent-200 dark:border-accent-800/40 bg-accent-50/50 dark:bg-accent-900/10 p-8">
          <h2 className="font-display text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
            Resume
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-4">
            Download my full resume for a detailed overview of experience, education, and skills.
          </p>
          <Button href="/resume.pdf" variant="primary" download="Amir_Sohail_Resume.pdf">
            Download Resume (PDF)
          </Button>
        </section>
      </AnimateOnScroll>
    </div>
  );
}
