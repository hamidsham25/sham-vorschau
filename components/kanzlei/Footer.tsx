import { telLink } from "@/lib/kontakt";
import type { Vorschau } from "@/lib/lead";

type FooterProps = {
  data: Vorschau;
  vorschauHinweis?: boolean;
};

export function Footer({ data, vorschauHinweis = true }: FooterProps) {
  const b = data.beratung;
  if (!b) return null;

  const adresseTeile = data.adresse?.split(",").map((t) => t.trim()) ?? [];

  return (
    <footer className="k-footer">
      <div className="k-footer__inner">
        <div>
          <a className="k-logo" href="#top">
            <span className="k-logo__mark">{b.logoKuerzel}</span>
            <span className="k-logo__text">
              <span className="k-logo__name" style={{ color: "var(--on-dark)" }}>
                {data.firma}
              </span>
              <span
                className="k-logo__sub"
                style={{ color: "var(--night-300)" }}
              >
                {b.untertitel}
              </span>
            </span>
          </a>
          <p style={{ maxWidth: 280, marginTop: 16 }}>{b.footerText}</p>
        </div>
        <div>
          <h2>Kanzlei</h2>
          <ul>
            <li>
              <a href="#kanzlei">Über uns</a>
            </li>
            <li>
              <a href="#team">Team</a>
            </li>
            {b.career ? (
              <li>
                <a href="#karriere">Karriere</a>
              </li>
            ) : null}
          </ul>
        </div>
        <div>
          <h2>Leistungen</h2>
          <ul>
            {data.leistungen.slice(0, 3).map((l) => (
              <li key={l.titel}>
                <a href="#leistungen">{l.titel}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Kontakt</h2>
          <ul>
            <li>
              <a href={telLink(data.telefon)}>{data.telefon}</a>
            </li>
            {adresseTeile[0] ? <li>{adresseTeile[0]}</li> : null}
            {adresseTeile[1] ? <li>{adresseTeile[1]}</li> : null}
          </ul>
        </div>
      </div>
      <div className="k-footer__bottom">
        <span>© 2026 {data.firma}</span>
        <span>
          {vorschauHinweis ? "Vorschau von Sham Studio" : "Impressum · Datenschutz"}
        </span>
      </div>
    </footer>
  );
}
