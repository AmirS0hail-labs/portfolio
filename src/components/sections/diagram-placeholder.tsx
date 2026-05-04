/**
 * DiagramPlaceholder — Image/diagram placeholder for case studies.
 *
 * Renders either an actual image (via next/image) or a styled placeholder box
 * with instructions on how to replace it. Used in case study pages for
 * architecture diagrams, flow charts, etc.
 *
 * @example
 * <DiagramPlaceholder
 *   alt="Subscription service architecture diagram"
 *   caption="Fig 1: System architecture for the refactored billing pipeline"
 * />
 */

import Image from "next/image";

interface DiagramPlaceholderProps {
  /** Alt text for the image (required for accessibility) */
  alt: string;
  /** Caption displayed below the image/placeholder */
  caption?: string;
  /** Image source path (relative to /public). If omitted, shows placeholder. */
  src?: string;
  /** Image width */
  width?: number;
  /** Image height */
  height?: number;
}

export function DiagramPlaceholder({
  alt,
  caption,
  src,
  width = 800,
  height = 400,
}: DiagramPlaceholderProps) {
  return (
    <figure className="my-8">
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="rounded-md border border-neutral-200 dark:border-neutral-800 w-full h-auto"
        />
      ) : (
        <div
          className="flex items-center justify-center rounded-md border-2 border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 p-8"
          style={{ minHeight: `${Math.min(height, 300)}px` }}
          role="img"
          aria-label={alt}
        >
          <div className="text-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mx-auto mb-2 text-neutral-400 dark:text-neutral-600"
              aria-hidden="true"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
            <p className="text-sm text-neutral-400 dark:text-neutral-600">{alt}</p>
            <p className="text-xs text-neutral-400 dark:text-neutral-600 mt-1">
              Replace with actual diagram
            </p>
          </div>
        </div>
      )}
      {caption && (
        <figcaption className="mt-2 text-center text-sm text-neutral-500 dark:text-neutral-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
