import { telLink } from "@/lib/kontakt";
import type { BauInhalt } from "@/content/bau/types";

type FooterProps = {
  content: BauInhalt;
  vorschauHinweis?: boolean;
};

export function Footer({ content, vorschauHinweis = true }: FooterProps) {
  const { firma, footerText } = content;

  return (
    <footer className="b-footer">
      <div className="b-container">
        <div className="b-footer__grid">
          <div>
            <a className="b-logo" href="#top">
              <span className="b-logo__mark" aria-hidden="true">
                {firma.logoKuerzel}
              </span>
              <span className="b-logo__text">
                <span className="b-logo__name">{firma.logoText}</span>
                <span className="b-logo__sub">{firma.unterzeile}</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs">{footerText}</p>
          </div>
          <div>
            <h3>Leistungen</h3>
            <ul>
              <li>
                <a href="#leistungen">Innenanstrich</a>
              </li>
              <li>
                <a href="#leistungen">Fassade</a>
              </li>
              <li>
                <a href="#leistungen">Lackierarbeiten</a>
              </li>
              <li>
                <a href="#leistungen">Bodenbeläge</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Betrieb</h3>
            <ul>
              <li>
                <a href="#ueber">Über uns</a>
              </li>
              <li>
                <a href="#referenzen">Referenzen</a>
              </li>
              <li>
                <a href="#karriere">Karriere</a>
              </li>
              <li>
                <a href="#kontakt">Kontakt</a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Kontakt</h3>
            <ul>
              <li>
                <a href={telLink(firma.telefon)}>{firma.telefon}</a>
              </li>
              <li>
                <a href={`mailto:${firma.email}`}>{firma.email}</a>
              </li>
              <li>{firma.adresse.strasse}</li>
              <li>
                {firma.adresse.plz} {firma.adresse.ort}
              </li>
            </ul>
          </div>
        </div>
        <div className="b-footer__bottom">
          <span>© 2026 {firma.name}</span>
          <span>
            {vorschauHinweis ? (
              "Vorschau von Sham Studio"
            ) : (
              <>
                <a href="#">Impressum</a> · <a href="#">Datenschutz</a>
              </>
            )}
          </span>
        </div>
      </div>
    </footer>
  );
}
