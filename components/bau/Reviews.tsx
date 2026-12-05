import { IconArrow } from "@/components/bau/icons";
import { Reveal } from "@/components/bau/Reveal";
import type { BauBewertungen } from "@/content/bau/types";

type ReviewsProps = {
  bewertungen: BauBewertungen;
};

function sterne(anzahl: number) {
  return "★".repeat(anzahl);
}

export function Reviews({ bewertungen }: ReviewsProps) {
  return (
    <section className="b-section b-section--muted" aria-labelledby="bew-title">
      <div className="b-container">
        <Reveal className="b-head">
          <div>
            <p className="b-label">Bewertungen</p>
            <h2 className="b-h2" id="bew-title">
              {bewertungen.titel}
            </h2>
          </div>
          <div className="b-head__aside">
            <a className="b-link" href={bewertungen.googleLink}>
              Alle Bewertungen bei Google <IconArrow />
            </a>
          </div>
        </Reveal>
        <div className="b-reviews">
          {bewertungen.eintraege.map((eintrag, index) => (
            <Reveal key={eintrag.name} stagger={index}>
              <figure className="b-review">
                <span
                  className="b-stars"
                  aria-label={`${eintrag.sterne} von 5 Sternen`}
                >
                  {sterne(eintrag.sterne)}
                </span>
                <blockquote>{eintrag.text}</blockquote>
                <figcaption>
                  <strong>{eintrag.name}</strong>
                  {eintrag.meta}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
