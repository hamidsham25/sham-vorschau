import type { MapGeometry } from "@/components/bau/mapGeometry";

type ServiceAreaMapSvgProps = {
  geometry: MapGeometry;
  activeIndex: number;
  hoverIndex?: number | null;
  onSelect?: (index: number) => void;
};

/**
 * SVG aus vorberechneter Geometrie (Server-Daten).
 * Wird vom Client für die Auswahl gerendert.
 */
export function ServiceAreaMapSvg({
  geometry,
  activeIndex,
  hoverIndex = null,
  onSelect,
}: ServiceAreaMapSvgProps) {
  const { viewBox, R, ringeKm, points } = geometry;

  function isActive(index: number) {
    return activeIndex === index || hoverIndex === index;
  }

  return (
    <svg viewBox={viewBox} role="img" aria-labelledby="mapSvgTitle">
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
        if (point.sitz) {
          return (
            <g key={point.name}>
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
            </g>
          );
        }
        return (
          <g key={point.name}>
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
          </g>
        );
      })}
    </svg>
  );
}
