/**
 * Site-wide constants — single source of truth for personal info, URLs, and navigation.
 * Update these values to personalize the portfolio.
 */

import type { NavLink, Metric, CaseStudy, Project } from "@/types";

/** Personal information */
export const SITE_NAME = "Amir Sohail";
export const SITE_TITLE = "Amir Sohail — Software Engineer";
export const SITE_DESCRIPTION =
  "Process-driven software engineer and product-minded developer who designs and builds systems that improve user metrics and product outcomes.";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://amirsohail.dev";

/** Social & contact links */
export const SOCIAL_LINKS = {
  github: "https://github.com/amirsohail",
  linkedin: "https://linkedin.com/in/amirsohail",
  email: "hello@amirsohail.dev",
} as const;

/** Primary navigation links rendered in the header */
export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Hero positioning sentence */
export const HERO_HEADLINE = "Amir Sohail";
export const HERO_SUBHEADLINE =
  "Process-driven software engineer and product-minded developer who designs and builds systems that improve user metrics and product outcomes.";

/** Impact metrics displayed on the home page */
export const IMPACT_METRICS: Metric[] = [
  {
    value: "+22%",
    label: "Retention",
    description: "Subscription refactor improved user retention through better billing UX and retry logic.",
  },
  {
    value: "−35%",
    label: "Drop-off",
    description: "Onboarding optimization reduced new-user drop-off by streamlining the signup flow.",
  },
  {
    value: "40%",
    label: "Faster Load",
    description: "Performance overhaul cut page load times through code splitting and caching strategies.",
  },
];

/** Case study metadata — used to render index cards and generate static params */
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "subscription-refactor",
    title: "Subscription Refactor",
    summary:
      "Redesigned the billing and subscription system to reduce churn and improve retention by +22%. Led architecture decisions, migrated payment logic, and measurably improved the user experience.",
    role: "Lead Engineer",
    timeline: "8 weeks",
    tags: ["Ruby on Rails", "React", "Stripe", "PostgreSQL", "CI/CD"],
    metrics: [
      { value: "+22%", label: "Retention", description: "User retention improvement" },
      { value: "3×", label: "Faster Billing", description: "Billing cycle processing speed" },
      { value: "−60%", label: "Support Tickets", description: "Billing-related support volume" },
    ],
    date: "2025-06-01",
  },
  {
    slug: "onboarding-optimization",
    title: "Onboarding Optimization",
    summary:
      "Reduced new-user drop-off by 35% through systematic UX research, funnel analysis, and iterative UI improvements to the signup and first-run experience.",
    role: "Frontend Engineer",
    timeline: "6 weeks",
    tags: ["React", "TypeScript", "A/B Testing", "Analytics", "UX Research"],
    metrics: [
      { value: "−35%", label: "Drop-off", description: "New-user signup drop-off reduction" },
      { value: "+18%", label: "Completion", description: "Onboarding completion rate" },
    ],
    date: "2025-03-01",
  },
  {
    slug: "performance-overhaul",
    title: "Performance Overhaul",
    summary:
      "Achieved 40% faster page loads across the application through code splitting, image optimization, caching strategies, and infrastructure improvements.",
    role: "Senior Engineer",
    timeline: "10 weeks",
    tags: ["React", "Webpack", "CDN", "Redis", "Docker", "Lighthouse"],
    metrics: [
      { value: "40%", label: "Faster Load", description: "Page load time reduction" },
      { value: "95+", label: "Lighthouse", description: "Lighthouse Performance score" },
    ],
    date: "2024-11-01",
  },
];

/** Sample projects for the Work page */
export const PROJECTS: Project[] = [
  {
    name: "Portfolio Site",
    description:
      "This portfolio — built with Next.js, TypeScript, Tailwind CSS, and MDX. Statically generated, accessible, and performance-optimized.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MDX"],
    github: "https://github.com/amirsohail/portfolio",
    demo: "https://amirsohail.dev",
  },
  {
    name: "API Gateway Service",
    description:
      "A lightweight API gateway built with Ruby on Rails that handles rate limiting, authentication, and request routing for microservices.",
    tech: ["Ruby on Rails", "Redis", "Docker", "PostgreSQL"],
    github: "https://github.com/amirsohail/api-gateway",
  },
  {
    name: "Component Library",
    description:
      "Shared React component library with TypeScript, Storybook documentation, and automated visual regression testing.",
    tech: ["React", "TypeScript", "Storybook", "Jest"],
    github: "https://github.com/amirsohail/component-lib",
  },
];
