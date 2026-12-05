import { Reveal } from "@/components/bau/Reveal";
import { buildMapGeometry } from "@/components/bau/mapGeometry";
import { ServiceAreaMapInteractive } from "@/components/bau/ServiceAreaMapInteractive";
import type { BauEinsatzgebiet } from "@/content/bau/types";

type ServiceAreaMapProps = {
  einsatzgebiet: BauEinsatzgebiet;
};

/** Server: Geometrie berechnen. Client: nur die Auswahl. */
export function ServiceAreaMap({ einsatzgebiet }: ServiceAreaMapProps) {
  const geometry = buildMapGeometry(einsatzgebiet);

  return (
    <section
      className="b-section"
      id="einsatzgebiet"
      aria-labelledby="map-title"
    >
      <div className="b-container">
        <Reveal className="b-head">
          <div>
            <p className="b-label">Einsatzgebiet</p>
            <h2 className="b-h2" id="map-title">
              Hier waren wir schon im Einsatz
            </h2>
          </div>
          <div className="b-head__aside">
            <p className="b-small">
              Wählen Sie einen Ort und sehen Sie, was wir dort zuletzt gemacht
              haben. Ihr Ort fehlt? Fragen Sie trotzdem.
            </p>
          </div>
        </Reveal>
        <ServiceAreaMapInteractive geometry={geometry} />
      </div>
    </section>
  );
}
