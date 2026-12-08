"use client";

import { useMemo, useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import type { MapGeometry } from "@/components/bau/mapGeometry";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type ServiceAreaMapSvgProps = {
  geometry: MapGeometry;
  activeIndex: number;
  hoverIndex?: number | null;
  onSelect?: (index: number) => void;
};

/**
 * SVG aus vorberechneter Geometrie.
 * Punkte erscheinen gestaffelt von innen nach außen (einmal, beim Sichtbarwerden).
 */
export function ServiceAreaMapSvg({
  geometry,
  activeIndex,
  hoverIndex = null,
  onSelect,
}: ServiceAreaMapSvgProps) {
  const { viewBox, R, ringeKm, points } = geometry;
  const svgRef = useRef<SVGSVGElement>(null);
  const isInView = useInView(svgRef, { once: true, margin: "-8% 0px" });
  const prefersReducedMotion = useReducedMotion();
  const reduce = Boolean(prefersReducedMotion);
  const visible = reduce || isInView;

  const delayByIndex = useMemo(() => {
    const ranked = points
      .map((point, index) => ({
        index,
        distance: Math.hypot(point.x, point.y),
      }))
      .sort((a, b) => a.distance - b.distance);

    const map = new Map<number, number>();
    ranked.forEach((item, order) => {
      map.set(item.index, order * 0.05);
    });
    return map;
  }, [points]);

  function isActive(index: number) {
    return activeIndex === index || hoverIndex === index;
  }

  return (
    <svg ref={svgRef} viewBox={viewBox} role="img" aria-labelledby="mapSvgTitle">
      <title id="mapSvgTitle">
        Schematische Karte des Einsatzgebiets mit Entfernungskreisen
      </title>
      <line x1={-R} y1={0} x2={R} y2={0} className="b-map__axis" />
      <line x1={0} y1={-R} x2={0} y2={R} className="b-map__axis" />
      {ringeKm.map((km) => {
        const a = km * Math.SQRT1_2;
        return (
          <g key={km}>
            <circle cx={0} cy={0} r={km} className="b-map__ring" />
            <text
              x={-a - 0.5}
              y={a + 0.5}
              textAnchor="end"
              className="b-map__ringlabel"
            >
              {km} km
            </text>
          </g>
        );
      })}
      {points.map((point, index) => {
        const delay = delayByIndex.get(index) ?? 0;
        const enter = {
          opacity: reduce ? 1 : 0,
        };
        const shown = { opacity: 1 };
        const transition = {
          duration: reduce ? 0 : 0.4,
          delay: reduce ? 0 : delay,
          ease: EASE_OUT,
        };

        if (point.sitz) {
          return (
            <motion.g
              key={point.name}
              initial={reduce ? false : enter}
              animate={visible ? shown : enter}
              transition={transition}
            >
              <rect
                x={point.x - 1.4}
                y={point.y - 1.4}
                width={2.8}
                height={2.8}
                className="b-map__home"
              />
              <text
                x={point.x + 2.2}
                y={point.y - 1.6}
                className="b-map__hometext"
              >
                Betrieb
              </text>
            </motion.g>
          );
        }

        return (
          <motion.g
            key={point.name}
            initial={reduce ? false : enter}
            animate={visible ? shown : enter}
            transition={transition}
          >
            <circle
              cx={point.x}
              cy={point.y}
              r={Number(point.r.toFixed(2))}
              className={`b-map__dot${isActive(index) ? " is-active" : ""}`}
              onClick={onSelect ? () => onSelect(index) : undefined}
            />
            <text
              x={point.x + point.r + 0.6}
              y={point.y + 0.6}
              className="b-map__place"
            >
              {point.name}
            </text>
          </motion.g>
        );
      })}
    </svg>
  );
}
