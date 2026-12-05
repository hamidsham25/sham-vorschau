import { Reveal } from "@/components/kanzlei/Reveal";
import type { Vorschau } from "@/lib/lead";

type FaqProps = {
  data: Vorschau;
};

export function Faq({ data }: FaqProps) {
  if (!data.faq.length) return null;

  return (
    <section className="k-section k-section--alt" id="faq">
      <div className="k-container k-faq-layout">
        <Reveal stagger={0}>
          <div>
            <span className="k-eyebrow">Häufige Fragen</span>
            <h2 className="k-h2" style={{ marginTop: 8 }}>
              Was Mandanten uns oft fragen
            </h2>
          </div>
        </Reveal>
        <Reveal stagger={1}>
          <div className="k-faq">
            {data.faq.map((eintrag, index) => (
              <details key={eintrag.frage} open={index === 0}>
                <summary>{eintrag.frage}</summary>
                <p className="k-faq__answer">{eintrag.antwort}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
