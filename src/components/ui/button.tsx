/**
 * Button — Polymorphic button/link component.
 *
 * Renders as <a> when `href` is provided, <button> otherwise.
 * Supports two variants:
 * - "primary": inverted monochrome (black bg / white text, reversed in dark mode)
 * - "secondary": outlined with border
 *
 * @example
 * <Button href="/contact" variant="primary">Get in Touch</Button>
 * <Button onClick={handleClick} variant="secondary">Learn More</Button>
 */

import type { ReactNode, ButtonHTMLAttributes } from "react";

interface ButtonBaseProps {
  /** Visual variant */
  variant?: "primary" | "secondary";
  /** Size preset */
  size?: "sm" | "md" | "lg";
  /** Content */
  children: ReactNode;
  /** Additional CSS classes */
  className?: string;
}

interface ButtonAsLink extends ButtonBaseProps {
  /** When provided, renders as an anchor tag */
  href: string;
  /** Download attribute for file links */
  download?: string;
  /** Link target */
  target?: string;
  /** Link rel */
  rel?: string;
  onClick?: never;
  type?: never;
  disabled?: never;
}

interface ButtonAsButton extends ButtonBaseProps {
  href?: never;
  download?: never;
  target?: never;
  rel?: never;
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
}

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const sizeClasses = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
} as const;

const variantClasses = {
  primary:
    "bg-accent-700 text-white hover:bg-accent-600 dark:bg-accent-600 dark:hover:bg-accent-500 shadow-md hover:shadow-lg",
  secondary:
    "border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:border-accent-500/40",
} as const;

export function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 disabled:opacity-50 disabled:pointer-events-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ("href" in props && props.href) {
    const { href, download, target, rel } = props;
    return (
      <a href={href} download={download} target={target} rel={rel} className={classes}>
        {children}
      </a>
    );
  }

  const { onClick, type = "button", disabled } = props as ButtonAsButton;
  return (
    <button onClick={onClick} type={type} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
