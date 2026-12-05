import { IconArrow, IconChat, IconPhone } from "@/components/bau/icons";
import { telLink, whatsappLink } from "@/lib/kontakt";
import type { BauFirma } from "@/content/bau/types";

type MobileBarProps = {
  firma: BauFirma;
};

export function MobileBar({ firma }: MobileBarProps) {
  const wa = whatsappLink(
    firma.whatsapp,
    `Hallo ${firma.name}, ich habe eine Anfrage.`,
  );

  return (
    <nav className="b-mobilebar" aria-label="Schnellkontakt">
      <a href={telLink(firma.telefon)}>
        <IconPhone /> Anrufen
      </a>
      <a href={wa}>
        <IconChat /> WhatsApp
      </a>
      <a href="#kontakt">
        Anfrage <IconArrow />
      </a>
    </nav>
  );
}
