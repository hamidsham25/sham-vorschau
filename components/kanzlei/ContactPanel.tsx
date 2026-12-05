import { ContactForm } from "@/components/kanzlei/ContactForm";
import { Reveal } from "@/components/kanzlei/Reveal";
import { telLink } from "@/lib/kontakt";
import type { Vorschau } from "@/lib/lead";

type ContactPanelProps = {
  data: Vorschau;
};

export function ContactPanel({ data }: ContactPanelProps) {
  const b = data.beratung;
  if (!b) return null;

  return (
    <section className="k-section" id="kontakt">
      <div className="k-container">
        <Reveal>
          <div className="k-contact">
            <div className="k-contact__info">
              <span className="k-eyebrow">Kontakt</span>
              <h2 className="k-h2">So erreichen Sie uns</h2>
              <dl style={{ margin: 0 }}>
                <div className="k-contact__row">
                  <dt>Telefon</dt>
                  <dd>
                    <a href={telLink(data.telefon)}>{data.telefon}</a>
                  </dd>
                </div>
                {data.email ? (
                  <div className="k-contact__row">
                    <dt>E-Mail</dt>
                    <dd>
                      <a href={`mailto:${data.email}`}>{data.email}</a>
                    </dd>
                  </div>
                ) : null}
                {data.adresse ? (
                  <div className="k-contact__row">
                    <dt>Adresse</dt>
                    <dd>{data.adresse}</dd>
                  </div>
                ) : null}
                <div className="k-contact__row">
                  <dt>Zeiten</dt>
                  <dd>{b.oeffnungszeiten}</dd>
                </div>
              </dl>
            </div>
            <ContactForm firma={data.firma} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
