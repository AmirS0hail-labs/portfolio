"use client";

/**
 * AnimateOnScroll — Lightweight scroll-triggered fade-in animation wrapper.
 *
 * Uses IntersectionObserver (no external deps like Framer Motion).
 * Adds `.animate-on-scroll` class initially, then `.is-visible` when element
 * enters viewport. Animations are defined in globals.css.
 *
 * Respects prefers-reduced-motion via CSS (animations are disabled in CSS).
 *
 * @example
 * <AnimateOnScroll>
 *   <Card>...</Card>
 * </AnimateOnScroll>
 *
 * // With stagger delay for lists:
 * <AnimateOnScroll stagger={2}>
 *   <Card>...</Card>
 * </AnimateOnScroll>
 */

import { useEffect, useRef, useState, type ReactNode } from "react";

interface AnimateOnScrollProps {
  children: ReactNode;
  /** Optional stagger index (1-6) for cascading delays */
  stagger?: number;
  /** Additional CSS classes */
  className?: string;
  /** IntersectionObserver threshold (0-1), default 0.1 */
  threshold?: number;
}

export function AnimateOnScroll({
  children,
  stagger,
  className = "",
  threshold = 0.1,
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el); // Only animate once
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const staggerClass = stagger ? `stagger-${stagger}` : "";

  return (
    <div
      ref={ref}
      className={`animate-on-scroll ${isVisible ? "is-visible" : ""} ${staggerClass} ${className}`}
    >
      {children}
    </div>
  );
}
