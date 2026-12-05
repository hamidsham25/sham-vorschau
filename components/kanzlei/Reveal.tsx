"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

/** Strong ease-out aus tokens (--ease-out). */
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Index for stagger delay. */
  stagger?: number;
  /**
   * hero: etwas mehr Weg und längere Dauer, animiert beim Mount
   * (Jurida-ähnlich, gestaffelter Einstieg).
   */
  variant?: "default" | "hero";
};

/**
 * Einmaliges Einblenden mit leichtem Hochschieben.
 * prefers-reduced-motion: sofort sichtbar, ohne Bewegung.
 */
export function Reveal({
  children,
  className,
  stagger = 0,
  variant = "default",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: variant === "hero" ? "0px" : "-8% 0px",
  });
  const prefersReducedMotion = useReducedMotion();
  const reduce = Boolean(prefersReducedMotion);
  const visible = reduce || isInView;

  const yOffset = variant === "hero" ? 28 : 16;
  const duration = variant === "hero" ? 0.6 : 0.5;
  const staggerStep = variant === "hero" ? 0.1 : 0.08;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y: yOffset }}
      animate={
        visible ? { opacity: 1, y: 0 } : { opacity: 0, y: yOffset }
      }
      transition={{
        duration: reduce ? 0 : duration,
        delay: reduce ? 0 : stagger * staggerStep,
        ease: EASE_OUT,
      }}
    >
      {children}
    </motion.div>
  );
}
