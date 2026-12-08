"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { MediaPlaceholder } from "@/components/bau/MediaPlaceholder";
import type { BauReferenz } from "@/content/bau/types";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type ReferenceCardProps = {
  referenz: BauReferenz;
  /** Index for stagger delay. */
  stagger?: number;
};

/**
 * Motion direkt auf .b-ref, damit grid-column (wide) und Hover am Element bleiben.
 */
export function ReferenceCard({
  referenz,
  stagger = 0,
}: ReferenceCardProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const prefersReducedMotion = useReducedMotion();
  const reduce = Boolean(prefersReducedMotion);
  const visible = reduce || isInView;

  return (
    <motion.figure
      ref={ref}
      className={`b-ref${referenz.wide ? " b-ref--wide" : ""}`}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{
        duration: reduce ? 0 : 0.5,
        delay: reduce ? 0 : stagger * 0.06,
        ease: EASE_OUT,
      }}
    >
      <div className="b-ref__media">
        {referenz.bild ? (
          <Image
            src={referenz.bild}
            alt=""
            width={referenz.wide ? 960 : 640}
            height={480}
            className="h-full w-full object-cover"
          />
        ) : (
          <MediaPlaceholder label={referenz.bildLabel} />
        )}
      </div>
      <figcaption>
        <strong>{referenz.titel}</strong>
        <span>
          {referenz.ort} · {referenz.jahr}
        </span>
      </figcaption>
    </motion.figure>
  );
}
