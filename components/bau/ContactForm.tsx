"use client";

import { useState, type FormEvent } from "react";
import { IconArrow, IconUpload } from "@/components/bau/icons";
import { Reveal } from "@/components/bau/Reveal";
import { telLink, whatsappLink } from "@/lib/kontakt";
import type { BauFirma, BauKontakt } from "@/content/bau/types";

type ContactFormProps = {
  firma: BauFirma;
  kontakt: BauKontakt;
};

export function ContactForm({ firma, kontakt }: ContactFormProps) {
  const [gesendet, setGesendet] = useState(false);
  const [fotoAnzahl, setFotoAnzahl] = useState(0);

  const wa = whatsappLink(
    firma.whatsapp,
    `Hallo ${firma.name}, ich habe eine Anfrage.`,
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setGesendet(true);
  }

  return (
    <section
      className="b-section b-section--muted"
      id="kontakt"
      aria-labelledby="kontakt-title"
    >
      <div className="b-container">
        <Reveal className="b-head">
          <div>
            <p className="b-label b-label--accent">{kontakt.label}</p>
            <h2 className="b-h2" id="kontakt-title">
              {kontakt.titel}
            </h2>
          </div>
          <div className="b-head__aside">
            <p className="b-small">{kontakt.aside}</p>
          </div>
        </Reveal>

        <Reveal className="b-contact" stagger={1}>
          {gesendet ? (
            <div
              className="b-form"
              role="status"
              aria-live="polite"
            >
              <p className="b-form__full" style={{ margin: 0 }}>
                Vielen Dank. Ihre Anfrage an {firma.name} ist eingegangen. Wir
                melden uns innerhalb von 24 Stunden.
              </p>
            </div>
          ) : (
            <form className="b-form" onSubmit={onSubmit} noValidate>
              <fieldset className="b-chips b-form__full">
                <legend>Worum geht es?</legend>
                {kontakt.leistungChips.map((chip, index) => (
                  <label className="b-chip" key={chip}>
                    <input
                      type="checkbox"
                      name="leistung"
                      value={chip}
                      defaultChecked={index === 0}
                    />
                    <span>{chip}</span>
                  </label>
                ))}
              </fieldset>

              <div className="b-field b-form__full">
                <label htmlFor="bau-f-msg">Kurze Beschreibung</label>
                <textarea
                  id="bau-f-msg"
                  name="nachricht"
                  placeholder="Zum Beispiel: Wohnzimmer und Flur, etwa 60 m², Wände und Decken weiß"
                />
              </div>

              <label className="b-drop b-form__full">
                <IconUpload />
                <div>
                  <strong>Fotos hinzufügen</strong>
                  <span>
                    {fotoAnzahl > 0
                      ? `${fotoAnzahl} ${fotoAnzahl === 1 ? "Bild" : "Bilder"} ausgewählt`
                      : "Bis zu 10 Bilder, direkt vom Handy"}
                  </span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  aria-label="Fotos hinzufügen"
                  onChange={(event) =>
                    setFotoAnzahl(event.target.files?.length ?? 0)
                  }
                />
              </label>

              <div className="b-field">
                <label htmlFor="bau-f-name">Name</label>
                <input id="bau-f-name" name="name" autoComplete="name" />
              </div>
              <div className="b-field">
                <label htmlFor="bau-f-tel">Telefon</label>
                <input
                  id="bau-f-tel"
                  name="telefon"
                  type="tel"
                  autoComplete="tel"
                />
              </div>
              <div className="b-field">
                <label htmlFor="bau-f-mail">E-Mail</label>
                <input
                  id="bau-f-mail"
                  name="email"
                  type="email"
                  autoComplete="email"
                />
              </div>
              <div className="b-field">
                <label htmlFor="bau-f-ort">PLZ und Ort</label>
                <input
                  id="bau-f-ort"
                  name="ort"
                  autoComplete="postal-code"
                  placeholder={`${firma.adresse.plz} ${firma.adresse.ort}`}
                />
              </div>

              <div className="b-form__foot b-form__full">
                <p>
                  Wir nutzen Ihre Angaben nur für diese Anfrage. Mehr dazu in
                  der Datenschutzerklärung.
                </p>
                <button className="b-btn b-btn--primary" type="submit">
                  Anfrage senden <IconArrow />
                </button>
              </div>
            </form>
          )}

          <aside className="b-contact__aside" aria-label="Direkter Kontakt">
            <div className="b-contact__row">
              <span className="b-label">Telefon</span>
              <a href={telLink(firma.telefon)}>{firma.telefon}</a>
            </div>
            <div className="b-contact__row">
              <span className="b-label">WhatsApp</span>
              <a href={wa}>{firma.whatsapp}</a>
            </div>
            <div className="b-contact__row">
              <span className="b-label">Betrieb</span>
              <p>
                {firma.adresse.strasse}
                <br />
                {firma.adresse.plz} {firma.adresse.ort}
              </p>
            </div>
            <div className="b-contact__row">
              <span className="b-label">Erreichbar</span>
              <p>
                {firma.zeiten.map((zeile) => (
                  <span key={zeile}>
                    {zeile}
                    <br />
                  </span>
                ))}
              </p>
            </div>
            <div className="b-promise">
              <strong>{kontakt.antwortversprechen}</strong>{" "}
              {kontakt.antwortversprechenDetail}
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
