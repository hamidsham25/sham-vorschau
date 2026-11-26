"use client";

import { motion, useReducedMotion } from "motion/react";
import { IconArrowUpRight } from "@/templates/garten/icons";
import type { Vorschau } from "@/lib/lead";

type HeroTrustCardProps = {
  data: Vorschau;
  className?: string;
};

export function HeroTrustCard({ data, className = "" }: HeroTrustCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const name = data.inhaber ?? data.firma;
  const role = data.inhaber ? "Ihr Ansprechpartner" : data.ort;
  const region = data.einzugsgebiet ?? data.ort;

  return (
    <aside
      aria-label="Ansprechpartner"
      className={`rounded-2xl bg-white px-5 py-5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] sm:px-6 sm:py-6 ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate font-heading text-base leading-tight text-[var(--farbe-dunkel)] sm:text-lg">
            {name}
          </p>
          <p className="mt-0.5 font-body text-xs text-[var(--farbe-nebentext)] sm:text-sm">
            {role}
          </p>
        </div>

        <a
          href="#kontakt"
          aria-label="Kontakt aufnehmen"
          className="group relative flex h-11 w-11 shrink-0 items-center justify-center overflow-visible rounded-full bg-[var(--farbe-akzent)] text-[var(--farbe-auf-akzent)] transition-colors duration-200 hover:bg-[var(--farbe-akzent-hover)]"
        >
          {!prefersReducedMotion ? (
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-full bg-[var(--farbe-akzent)]"
              animate={{ scale: [1, 1.55], opacity: [0.5, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
                repeatDelay: 0.4,
              }}
            />
          ) : null}
          <IconArrowUpRight
            size={20}
            className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>

      <div className="mt-5 border-t border-[var(--farbe-flaeche)] pt-4">
        <p className="font-heading text-lg font-bold leading-snug text-[var(--farbe-dunkel)] sm:text-xl">
          {region}
        </p>
        <p className="mt-1.5 font-body text-sm text-[var(--farbe-nebentext)]">
          Persönliche Beratung vor Ort
        </p>
      </div>
    </aside>
  );
}
