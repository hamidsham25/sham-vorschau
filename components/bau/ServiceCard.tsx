import Image from "next/image";
import { IconArrow } from "@/components/bau/icons";
import { MediaPlaceholder } from "@/components/bau/MediaPlaceholder";
import type { BauLeistung } from "@/content/bau/types";

type ServiceCardProps = {
  leistung: BauLeistung;
};

export function ServiceCard({ leistung }: ServiceCardProps) {
  return (
    <a className="b-service" href="#kontakt">
      <div className="b-service__media">
        {leistung.bild ? (
          <Image
            src={leistung.bild}
            alt=""
            width={640}
            height={480}
            className="h-full w-full object-cover"
          />
        ) : (
          <MediaPlaceholder label={leistung.bildLabel} />
        )}
      </div>
      <div className="b-service__body">
        <span className="b-num">{leistung.nummer}</span>
        <h3 className="b-h3">{leistung.titel}</h3>
        <p>{leistung.text}</p>
        <span className="b-service__more">
          Anfragen <IconArrow />
        </span>
      </div>
    </a>
  );
}
