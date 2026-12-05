import { telLink } from "@/lib/kontakt";
import type { BauNotdienst } from "@/content/bau/types";

type NotdienstBarProps = {
  notdienst: BauNotdienst;
  telefon: string;
};

export function NotdienstBar({ notdienst, telefon }: NotdienstBarProps) {
  return (
    <div className="b-notdienst">
      <div className="b-container">
        <span>
          <strong>Notdienst</strong> {notdienst.text}
        </span>
        <a href={telLink(telefon)}>{notdienst.telefonLabel}</a>
      </div>
    </div>
  );
}
