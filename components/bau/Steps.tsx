import { Reveal } from "@/components/bau/Reveal";
import type { BauAblaufSchritt } from "@/content/bau/types";

type StepsProps = {
  titel: string;
  schritte: BauAblaufSchritt[];
};

export function Steps({ titel, schritte }: StepsProps) {
  return (
    <section className="b-section" aria-labelledby="ablauf-title">
      <div className="b-container">
        <Reveal className="b-head">
          <div>
            <p className="b-label">Ablauf</p>
            <h2 className="b-h2" id="ablauf-title">
              {titel}
            </h2>
          </div>
        </Reveal>
        <ol className="b-steps">
          {schritte.map((schritt, index) => (
            <li key={schritt.titel} className="b-step">
              <Reveal stagger={index}>
                <h3 className="b-h3">{schritt.titel}</h3>
                <p>{schritt.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
