import { BtnArrow } from "@/components/kanzlei/BtnArrow";
import { Reveal } from "@/components/kanzlei/Reveal";
import { ServiceCard } from "@/components/kanzlei/ServiceCard";
import type { Vorschau } from "@/lib/lead";

type ServicesProps = {
  data: Vorschau;
};

export function Services({ data }: ServicesProps) {
  return (
    <section className="k-section k-section--alt" id="leistungen">
      <div className="k-container">
        <Reveal>
          <div className="k-section__head">
            <div>
              <span className="k-eyebrow">Leistungen</span>
              <h2 className="k-h2">Wobei wir Sie unterstützen</h2>
            </div>
            <a className="k-btn k-btn--link" href="#leistungen">
              Alle Leistungen <BtnArrow />
            </a>
          </div>
        </Reveal>
        <div className="k-grid-3">
          {data.leistungen.map((leistung, index) => (
            <Reveal key={leistung.titel} stagger={index} className="h-full">
              <ServiceCard leistung={leistung} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
