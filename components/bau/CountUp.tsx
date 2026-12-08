"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";

const EASE_OUT = (t: number) => 1 - Math.pow(1 - t, 3);
const DURATION_MS = 900;

type CountUpProps = {
  wert: string;
  className?: string;
};

function parseGermanWert(wert: string): { target: number; decimals: number } {
  const decimals = wert.includes(",") ? (wert.split(",")[1]?.length ?? 0) : 0;
  const normalized = wert.replace(/\./g, "").replace(",", ".");
  return { target: Number.parseFloat(normalized), decimals };
}

function formatGerman(value: number, decimals: number): string {
  return value.toLocaleString("de-DE", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Zählt einmal hoch, wenn sichtbar. Reduced motion: Endwert sofort. */
export function CountUp({ wert, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const prefersReducedMotion = useReducedMotion();
  const reduce = Boolean(prefersReducedMotion);
  const { target, decimals } = parseGermanWert(wert);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduce || Number.isNaN(target)) {
      el.textContent = wert;
      return;
    }

    if (!isInView || started.current) return;
    started.current = true;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / DURATION_MS);
      el.textContent = formatGerman(target * EASE_OUT(progress), decimals);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        el.textContent = formatGerman(target, decimals);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, reduce, target, decimals, wert]);

  const initial =
    reduce || Number.isNaN(target) ? wert : formatGerman(0, decimals);

  return (
    <span ref={ref} className={className}>
      {initial}
    </span>
  );
}
