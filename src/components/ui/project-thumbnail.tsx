/**
 * ProjectThumbnail — Abstract CSS art thumbnail for project cards.
 *
 * Generates a unique visual pattern based on the project name using
 * seeded gradient angles and accent palette colors. Each project
 * gets a visually distinct but cohesive thumbnail.
 *
 * Patterns: layered gradients with geometric shapes via CSS.
 */

interface ProjectThumbnailProps {
  /** Project name — used to seed the pattern */
  name: string;
  /** Additional CSS classes */
  className?: string;
}

/** Simple deterministic hash from string to number */
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

const patterns = [
  // Diagonal stripes + circle
  (angle: number) => ({
    backgroundImage: `
      repeating-linear-gradient(
        ${angle}deg,
        transparent,
        transparent 12px,
        var(--color-accent-400) 12px,
        var(--color-accent-400) 13px
      ),
      radial-gradient(circle at 70% 60%, var(--color-accent-300) 0%, transparent 50%)
    `,
    backgroundColor: "var(--color-accent-800)",
  }),
  // Dot grid + gradient sweep
  (angle: number) => ({
    backgroundImage: `
      radial-gradient(circle, var(--color-accent-400) 1px, transparent 1px),
      linear-gradient(${angle}deg, var(--color-accent-900) 0%, var(--color-accent-700) 100%)
    `,
    backgroundSize: "16px 16px, 100% 100%",
  }),
  // Layered circles
  (angle: number) => ({
    backgroundImage: `
      radial-gradient(circle at ${30 + (angle % 40)}% 40%, var(--color-accent-500) 0%, transparent 40%),
      radial-gradient(circle at ${60 + (angle % 30)}% 70%, var(--color-accent-400) 0%, transparent 35%),
      radial-gradient(circle at 50% 50%, var(--color-accent-300) 0%, transparent 60%)
    `,
    backgroundColor: "var(--color-accent-900)",
  }),
  // Circuit-board lines
  (angle: number) => ({
    backgroundImage: `
      linear-gradient(${angle}deg, var(--color-accent-600) 1px, transparent 1px),
      linear-gradient(${angle + 90}deg, var(--color-accent-600) 1px, transparent 1px),
      radial-gradient(circle at 25% 25%, var(--color-accent-400) 2px, transparent 2px),
      radial-gradient(circle at 75% 75%, var(--color-accent-400) 2px, transparent 2px)
    `,
    backgroundSize: "24px 24px, 24px 24px, 48px 48px, 48px 48px",
    backgroundColor: "var(--color-accent-950)",
  }),
  // Mesh gradient
  (angle: number) => ({
    backgroundImage: `
      radial-gradient(ellipse at ${20 + (angle % 30)}% 20%, var(--color-accent-600) 0%, transparent 50%),
      radial-gradient(ellipse at ${70 - (angle % 20)}% 80%, var(--color-accent-500) 0%, transparent 50%),
      linear-gradient(${angle}deg, var(--color-accent-900) 0%, var(--color-accent-800) 100%)
    `,
  }),
];

export function ProjectThumbnail({ name, className = "" }: ProjectThumbnailProps) {
  const hash = hashString(name);
  const patternIndex = hash % patterns.length;
  const angle = (hash % 180) + 15; // 15-195 degrees
  const style = patterns[patternIndex](angle);

  return (
    <div
      className={`aspect-[16/9] w-full rounded-t-xl overflow-hidden transition-transform duration-500 group-hover:scale-105 ${className}`}
      style={style}
      aria-hidden="true"
    >
      {/* Subtle noise texture overlay */}
      <div className="w-full h-full opacity-10 mix-blend-overlay bg-[length:200px_200px]" />
    </div>
  );
}
