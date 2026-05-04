/**
 * Shared TypeScript interfaces used across the portfolio.
 * Defines core data models for case studies, metrics, projects, and forms.
 */

/** A single measurable impact metric displayed on cards and case studies. */
export interface Metric {
  /** The numeric or shorthand value, e.g. "+22%" */
  value: string;
  /** Short label, e.g. "Retention" */
  label: string;
  /** Extended description for context */
  description: string;
}

/** Metadata and content descriptor for a case study. */
export interface CaseStudy {
  /** URL-safe slug, e.g. "subscription-refactor" */
  slug: string;
  /** Display title */
  title: string;
  /** One-line summary */
  summary: string;
  /** Role held during the project */
  role: string;
  /** Duration or timeframe, e.g. "8 weeks" */
  timeline: string;
  /** Technology tags */
  tags: string[];
  /** Key impact metrics */
  metrics: Metric[];
  /** Publication or project date (ISO string) */
  date: string;
}

/** A project displayed on the Work page. */
export interface Project {
  /** Project name */
  name: string;
  /** Short description */
  description: string;
  /** Technologies used */
  tech: string[];
  /** GitHub repository URL */
  github?: string;
  /** Live demo URL */
  demo?: string;
}

/** A single event in a project execution timeline. */
export interface TimelineEvent {
  /** Phase title, e.g. "Discovery" */
  phase: string;
  /** Duration or date range */
  duration: string;
  /** Description of work done */
  description: string;
}

/** Contact form submission data (validated by Zod on the server). */
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

/** Navigation link used in the header. */
export interface NavLink {
  /** Display label */
  label: string;
  /** Route path */
  href: string;
}
