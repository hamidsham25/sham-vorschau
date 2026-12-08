import { ReferenceCard } from "@/components/bau/ReferenceCard";
import { Reveal } from "@/components/bau/Reveal";
import type { BauReferenz } from "@/content/bau/types";

type ReferencesProps = {
  titel: string;
  aside: string;
  referenzen: BauReferenz[];
};

export function References({ titel, aside, referenzen }: ReferencesProps) {
  return (
    <section
      className="b-section b-section--muted"
      id="referenzen"
      aria-labelledby="ref-title"
    >
      <div className="b-container">
        <Reveal className="b-head">
          <div>
            <p className="b-label">Referenzen</p>
            <h2 className="b-h2" id="ref-title">
              {titel}
            </h2>
          </div>
          <div className="b-head__aside">
            <p className="b-small">{aside}</p>
          </div>
        </Reveal>
        <div className="b-refs">
          {referenzen.map((referenz, index) => (
            <ReferenceCard
              key={`${referenz.titel}-${referenz.ort}`}
              referenz={referenz}
              stagger={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
