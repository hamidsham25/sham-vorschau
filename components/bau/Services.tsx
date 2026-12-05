import { Reveal } from "@/components/bau/Reveal";
import { ServiceCard } from "@/components/bau/ServiceCard";
import type { BauLeistung } from "@/content/bau/types";

type ServicesProps = {
  titel: string;
  aside: string;
  leistungen: BauLeistung[];
};

export function Services({ titel, aside, leistungen }: ServicesProps) {
  return (
    <section
      className="b-section b-raster"
      id="leistungen"
      aria-labelledby="leistungen-title"
    >
      <div className="b-container">
        <Reveal className="b-head">
          <div>
            <p className="b-label">Leistungen</p>
            <h2 className="b-h2" id="leistungen-title">
              {titel}
            </h2>
          </div>
          <div className="b-head__aside">
            <p className="b-small">{aside}</p>
          </div>
        </Reveal>
        <div className="b-services">
          {leistungen.map((leistung, index) => (
            <Reveal key={leistung.nummer} stagger={index}>
              <ServiceCard leistung={leistung} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
