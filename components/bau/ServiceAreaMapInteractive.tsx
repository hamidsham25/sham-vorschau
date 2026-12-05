"use client";

import { useState } from "react";
import type { MapGeometry } from "@/components/bau/mapGeometry";
import { ServiceAreaMapSvg } from "@/components/bau/ServiceAreaMapSvg";

type ServiceAreaMapInteractiveProps = {
  geometry: MapGeometry;
};

/** Client-Insel: Ortsauswahl und aktive Punkte. */
export function ServiceAreaMapInteractive({
  geometry,
}: ServiceAreaMapInteractiveProps) {
  const [activeIndex, setActiveIndex] = useState(geometry.initialIndex);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const active = geometry.points[activeIndex];

  return (
    <div className="b-map">
      <div className="b-map__canvas">
        <ServiceAreaMapSvg
          geometry={geometry}
          activeIndex={activeIndex}
          hoverIndex={hoverIndex}
          onSelect={setActiveIndex}
        />
        <div className="b-map__scale">
          <span>Schematisch, Entfernungen ab Betriebssitz</span>
          <span>
            {geometry.totalProjekte.toLocaleString("de-DE")} Projekte
          </span>
        </div>
      </div>

      <div className="b-map__list">
        <header>
          <p className="b-label">Orte und Projekte</p>
        </header>
        <ul>
          {geometry.points.map((point, index) => (
            <li key={point.name}>
              <button
                type="button"
                aria-pressed={activeIndex === index}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(null)}
              >
                <span>{point.name}</span>
                <span>
                  {point.projekte.toLocaleString("de-DE")} Projekte
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="b-map__detail" aria-live="polite">
          {active ? (
            <>
              <strong>{active.name}</strong>
              {active.projekte.toLocaleString("de-DE")} Projekte. Zuletzt:{" "}
              {active.zuletzt}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
