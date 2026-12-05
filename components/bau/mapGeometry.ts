import type { BauEinsatzgebiet, BauOrt } from "@/content/bau/types";

export type MapPoint = {
  name: string;
  x: number;
  y: number;
  r: number;
  projekte: number;
  zuletzt: string;
  sitz?: boolean;
};

export type MapGeometry = {
  viewBox: string;
  R: number;
  ringeKm: number[];
  points: MapPoint[];
  totalProjekte: number;
  initialIndex: number;
};

function proj(
  lat: number,
  lng: number,
  lat0: number,
  lng0: number,
): { x: number; y: number } {
  return {
    x: (lng - lng0) * Math.cos((lat0 * Math.PI) / 180) * 111.32,
    y: -(lat - lat0) * 110.57,
  };
}

export function buildMapGeometry(data: BauEinsatzgebiet): MapGeometry {
  const R = Math.max(...data.ringeKm) + 4;
  const { lat: lat0, lng: lng0 } = data.sitz;
  const maxP = Math.max(...data.orte.map((o) => o.projekte));

  const points: MapPoint[] = data.orte.map((ort: BauOrt) => {
    const { x, y } = proj(ort.lat, ort.lng, lat0, lng0);
    const r = 0.7 + 1.6 * Math.sqrt(ort.projekte / maxP);
    return {
      name: ort.name,
      x,
      y,
      r,
      projekte: ort.projekte,
      zuletzt: ort.zuletzt,
      sitz: ort.sitz,
    };
  });

  const hannoverIndex = data.orte.findIndex((o) => o.name === "Hannover");

  return {
    viewBox: `${-R} ${-R * 0.8} ${2 * R} ${2 * R * 0.8}`,
    R,
    ringeKm: data.ringeKm,
    points,
    totalProjekte: data.orte.reduce((sum, o) => sum + o.projekte, 0),
    initialIndex: hannoverIndex >= 0 ? hannoverIndex : 0,
  };
}
