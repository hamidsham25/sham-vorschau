"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { IconArrow } from "@/components/bau/icons";
import { MediaPlaceholder } from "@/components/bau/MediaPlaceholder";
import type { BauLeistung } from "@/content/bau/types";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type ServiceCardProps = {
  leistung: BauLeistung;
  /** Index for stagger delay. */
  stagger?: number;
};

/**
 * Motion direkt auf .b-service, damit das Raster (nth-child-Borders) intakt bleibt.
 */
export function ServiceCard({ leistung, stagger = 0 }: ServiceCardProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const prefersReducedMotion = useReducedMotion();
  const reduce = Boolean(prefersReducedMotion);
  const visible = reduce || isInView;

  return (
    <motion.a
      ref={ref}
      className="b-service"
      href="#kontakt"
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{
        duration: reduce ? 0 : 0.5,
        delay: reduce ? 0 : stagger * 0.06,
        ease: EASE_OUT,
      }}
    >
      <div className="b-service__media">
        {leistung.bild ? (
          <Image
            src={leistung.bild}
            alt=""
            width={640}
            height={480}
            className="h-full w-full object-cover"
          />
        ) : (
          <MediaPlaceholder label={leistung.bildLabel} />
        )}
      </div>
      <div className="b-service__body">
        <span className="b-num">{leistung.nummer}</span>
        <h3 className="b-h3">{leistung.titel}</h3>
        <p>{leistung.text}</p>
        <span className="b-service__more">
          Anfragen <IconArrow />
        </span>
      </div>
    </motion.a>
  );
}
