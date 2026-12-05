import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Für spätere Scroll-Animationen mit /animate. */
  stagger?: number;
  variant?: "default" | "hero";
};

/**
 * Platzhalter-Wrapper für kommende Motion-Animationen.
 * Aktuell ohne Bewegung, damit /animate nur die Wrapper füllen muss.
 */
export function Reveal({ children, className }: RevealProps) {
  if (className) {
    return <div className={className}>{children}</div>;
  }
  return <>{children}</>;
}
