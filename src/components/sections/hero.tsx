/**
 * Hero — Landing section with headline, positioning statement, and CTAs.
 *
 * Server component. Renders the primary value proposition and two call-to-action
 * buttons (View Case Studies + Download Resume). Designed for max impact
 * above the fold on the home page.
 *
 * @example
 * <Hero
 *   headline="Amir Sohail"
 *   subheadline="Process-driven software engineer..."
 *   ctas={[
 *     { label: "View Case Studies", href: "/case-studies", variant: "primary" },
 *     { label: "Download Resume", href: "/resume.pdf", variant: "secondary" },
 *   ]}
 * />
 */

import { Button } from "@/components/ui/button";

interface HeroCTA {
  label: string;
  href: string;
  variant: "primary" | "secondary";
  download?: string;
}

interface HeroProps {
  /** Main heading (H1) — typically the name */
  headline: string;
  /** Supporting text — positioning statement */
  subheadline: string;
  /** Call-to-action buttons */
  ctas: HeroCTA[];
}

export function Hero({ headline, subheadline, ctas }: HeroProps) {
  return (
    <section className="py-16 sm:py-24" aria-label="Introduction">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-4">
        {headline}
      </h1>
      <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed mb-8">
        {subheadline}
      </p>
      <div className="flex flex-wrap gap-3">
        {ctas.map((cta) => (
          <Button
            key={cta.href}
            href={cta.href}
            variant={cta.variant}
            size="lg"
            download={cta.download}
          >
            {cta.label}
          </Button>
        ))}
      </div>
    </section>
  );
}
