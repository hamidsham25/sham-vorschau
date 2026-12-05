import Image from "next/image";
import { BtnArrow } from "@/components/kanzlei/BtnArrow";
import type { Leistung } from "@/lib/lead";

type ServiceCardProps = {
  leistung: Leistung;
  href?: string;
};

export function ServiceCard({ leistung, href = "#kontakt" }: ServiceCardProps) {
  return (
    <a className="k-service h-full" href={href}>
      <div className="k-service__media">
        {leistung.bild ? (
          <Image
            src={leistung.bild}
            alt=""
            fill
            sizes="(max-width: 760px) 100vw, 33vw"
            className="object-cover"
          />
        ) : null}
      </div>
      <div className="k-service__body">
        <h3 className="k-service__title line-clamp-2">{leistung.titel}</h3>
        <p className="k-service__text line-clamp-3">{leistung.text}</p>
        <span className="k-service__more">
          Mehr erfahren <BtnArrow />
        </span>
      </div>
    </a>
  );
}
