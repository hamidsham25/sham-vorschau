import Image from "next/image";
import { BtnArrow } from "@/components/kanzlei/BtnArrow";
import { Reveal } from "@/components/kanzlei/Reveal";
import type { Vorschau } from "@/lib/lead";

type HeroProps = {
  data: Vorschau;
};

export function Hero({ data }: HeroProps) {
  const b = data.beratung;
  if (!b) return null;

  const heroBild = data.bilder.hero;

  return (
    <section className="k-hero">
      <div className="k-hero__media" aria-hidden="true">
        {heroBild ? (
          <Image
            src={heroBild}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        ) : null}
      </div>
      <div className="k-hero__inner">
        <div>
          <Reveal variant="hero" stagger={0}>
            <span className="k-eyebrow k-eyebrow--on-dark">{b.heroEyebrow}</span>
          </Reveal>
          <Reveal variant="hero" stagger={1}>
            <h1 className="k-hero__title">{data.claim}</h1>
          </Reveal>
          <Reveal variant="hero" stagger={2}>
            <p className="k-hero__text">{data.intro}</p>
          </Reveal>
          <Reveal variant="hero" stagger={3}>
            <div className="k-hero__actions">
              <a className="k-btn k-btn--light" href="#kontakt">
                Erstgespräch anfragen <BtnArrow />
              </a>
              <a className="k-btn k-btn--outline-light" href="#leistungen">
                Leistungen ansehen
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal variant="hero" stagger={4}>
          <div className="k-hero__trust">
            <div className="k-avatars">
              {b.heroTrust.avatars.map((avatar) => (
                <span key={avatar.initialen} className="k-avatar">
                  {avatar.bild ? (
                    <Image
                      src={avatar.bild}
                      alt=""
                      width={48}
                      height={48}
                      className="k-avatar__img"
                    />
                  ) : (
                    avatar.initialen
                  )}
                </span>
              ))}
            </div>
            <div className="k-trust-text">
              {b.heroTrust.zeile}
              <span>{b.heroTrust.unterzeile}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
