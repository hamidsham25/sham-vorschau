import { IconArrow, IconChat, IconCheck } from "@/components/bau/icons";
import { Reveal } from "@/components/bau/Reveal";
import { whatsappLink } from "@/lib/kontakt";
import type { BauFirma, BauKarriere } from "@/content/bau/types";

type CareerProps = {
  karriere: BauKarriere;
  firma: BauFirma;
};

export function Career({ karriere, firma }: CareerProps) {
  const wa = whatsappLink(
    firma.whatsapp,
    `Hallo, ich interessiere mich für eine Stelle bei ${firma.name}.`,
  );

  return (
    <section
      className="b-section b-section--dark"
      id="karriere"
      aria-labelledby="karriere-title"
    >
      <div className="b-container">
        <div className="b-career">
          <Reveal>
            <p className="b-label b-label--accent">{karriere.label}</p>
            <h2 className="b-h2" id="karriere-title">
              {karriere.titel}
            </h2>
            <p className="b-lead">{karriere.lead}</p>
            <ul className="b-benefits">
              {karriere.vorteile.map((vorteil) => (
                <li key={vorteil}>
                  <IconCheck /> {vorteil}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal stagger={1}>
            <ul className="b-jobs">
              {karriere.stellen.map((stelle) => (
                <li key={stelle.titel}>
                  <a className="b-job" href={stelle.href}>
                    <div>
                      <strong>{stelle.titel}</strong>
                      <span>{stelle.meta}</span>
                    </div>
                    <IconArrow />
                  </a>
                </li>
              ))}
            </ul>
            <div className="b-career__cta">
              <a className="b-btn b-btn--primary" href="#kontakt">
                {karriere.ctaPrimary} <IconArrow />
              </a>
              <a className="b-btn b-btn--outline-light" href={wa}>
                <IconChat /> {karriere.ctaWhatsApp}
              </a>
            </div>
            <p className="b-small mt-4">{karriere.hinweis}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
