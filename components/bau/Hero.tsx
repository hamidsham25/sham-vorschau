import Image from "next/image";
import { IconArrow, IconClock } from "@/components/bau/icons";
import { MediaPlaceholder } from "@/components/bau/MediaPlaceholder";
import { Reveal } from "@/components/bau/Reveal";
import type { BauHero } from "@/content/bau/types";

type HeroProps = {
  hero: BauHero;
};

export function Hero({ hero }: HeroProps) {
  return (
    <section className="b-hero" aria-labelledby="hero-title">
      <div className="b-hero__media" aria-hidden="true">
        {hero.bild ? (
          <Image
            src={hero.bild}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : hero.video ? (
          <video src={hero.video} autoPlay muted loop playsInline />
        ) : (
          <MediaPlaceholder
            label="Hero-Foto oder Video: Fassade im Streiflicht"
            variant="dark"
          />
        )}
      </div>
      <div className="b-container">
        <Reveal variant="hero" className="b-hero__block">
          <p className="b-label b-label--accent">{hero.label}</p>
          <h1 className="b-display" id="hero-title">
            {hero.titel}
          </h1>
          <p className="b-lead">{hero.lead}</p>
          <div className="b-hero__actions">
            <a className="b-btn b-btn--primary" href="#kontakt">
              Kostenlose Besichtigung anfragen <IconArrow />
            </a>
            <a className="b-btn b-btn--ghost" href="#referenzen">
              Projekte ansehen
            </a>
          </div>
          <div className="b-hero__meta">
            {hero.verfuegbarkeit ? (
              <span className="b-avail">{hero.verfuegbarkeit}</span>
            ) : null}
            <span>
              <span className="b-stars" aria-hidden="true">
                ★★★★★
              </span>{" "}
              {hero.bewertungsZeile}
            </span>
            <span>
              <IconClock /> {hero.antwortZeit}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
