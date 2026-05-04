/**
 * Badge — Small label for technology tags, status indicators, etc.
 *
 * @example
 * <Badge label="React" />
 * <Badge label="TypeScript" />
 */

interface BadgeProps {
  /** Text label displayed inside the badge */
  label: string;
  /** Additional CSS classes */
  className?: string;
}

export function Badge({ label, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-full bg-accent-100 dark:bg-accent-900/30 px-2.5 py-0.5 text-xs font-medium text-accent-800 dark:text-accent-300 ${className}`}
    >
      {label}
    </span>
  );
}
