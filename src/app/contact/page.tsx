/**
 * Contact page — Contact form and direct contact info.
 */

import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/contact-form";
import { SOCIAL_LINKS } from "@/lib/constants";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Get in touch with Amir Sohail — for job opportunities, collaborations, or questions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10">
        <h1 className="font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-3">
          Contact
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl">
          Interested in working together? Have a question about my work? Send a message
          below or reach out directly.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
        {/* Contact form — 3 columns */}
        <div className="md:col-span-3">
          <ContactForm />
        </div>

        {/* Direct contact info — 2 columns */}
        <aside className="md:col-span-2" aria-label="Contact information">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
            Direct Contact
          </h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1">
                Email
              </p>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="text-accent-700 dark:text-accent-400 underline underline-offset-4 decoration-accent-300 hover:decoration-accent-600 dark:decoration-accent-700 dark:hover:decoration-accent-400 transition-colors"
              >
                {SOCIAL_LINKS.email}
              </a>
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1">
                GitHub
              </p>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-700 dark:text-accent-400 underline underline-offset-4 decoration-accent-300 hover:decoration-accent-600 dark:decoration-accent-700 dark:hover:decoration-accent-400 transition-colors"
              >
                github.com/amirsohail
              </a>
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider mb-1">
                LinkedIn
              </p>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-700 dark:text-accent-400 underline underline-offset-4 decoration-accent-300 hover:decoration-accent-600 dark:decoration-accent-700 dark:hover:decoration-accent-400 transition-colors"
              >
                linkedin.com/in/amirsohail
              </a>
            </div>
          </div>

          {/* Resume download */}
          <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800">
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">
              Looking for my resume?
            </p>
            <a
              href="/resume.pdf"
              download="Amir_Sohail_Resume.pdf"
              className="inline-flex items-center text-sm font-medium text-neutral-900 dark:text-neutral-100 underline underline-offset-4"
            >
              Download Resume (PDF)
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
