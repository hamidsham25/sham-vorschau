import { telLink } from "@/lib/kontakt";
import type { Vorschau } from "@/lib/lead";

type TopbarProps = {
  data: Vorschau;
};

export function Topbar({ data }: TopbarProps) {
  const b = data.beratung;
  if (!b) return null;

  return (
    <div className="k-topbar">
      <div className="k-topbar__inner">
        <div className="k-topbar__group">
          <a className="k-topbar__item" href={telLink(data.telefon)}>
            Telefon <strong>{data.telefon}</strong>
          </a>
          <span className="k-topbar__item k-topbar__desktop-only">
            {b.oeffnungszeiten}
          </span>
        </div>
        {data.adresse ? (
          <div className="k-topbar__group k-topbar__desktop-only">
            <span className="k-topbar__item">{data.adresse}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
