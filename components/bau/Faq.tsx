import { IconPlus } from "@/components/bau/icons";
import { Reveal } from "@/components/bau/Reveal";
import type { BauFaq } from "@/content/bau/types";

type FaqProps = {
  titel: string;
  eintraege: BauFaq[];
};

export function Faq({ titel, eintraege }: FaqProps) {
  return (
    <section className="b-section" aria-labelledby="faq-title">
      <div className="b-container">
        <Reveal className="b-head">
          <div>
            <p className="b-label">Häufige Fragen</p>
            <h2 className="b-h2" id="faq-title">
              {titel}
            </h2>
          </div>
        </Reveal>
        <div className="b-faq">
          {eintraege.map((eintrag) => (
            <details key={eintrag.frage}>
              <summary>
                {eintrag.frage} <IconPlus />
              </summary>
              <p>{eintrag.antwort}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
