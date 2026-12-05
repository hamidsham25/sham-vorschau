import Image from "next/image";
import { BtnArrow } from "@/components/kanzlei/BtnArrow";
import { Reveal } from "@/components/kanzlei/Reveal";
import { telLink } from "@/lib/kontakt";
import type { Vorschau } from "@/lib/lead";

type CtaBandProps = {
  data: Vorschau;
};

export function CtaBand({ data }: CtaBandProps) {
  const b = data.beratung;
  if (!b) return null;

  return (
    <section className="k-cta">
      {b.ctaBild ? (
        <div className="k-cta__media" aria-hidden="true">
          <Image
            src={b.ctaBild}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}
      <div className="k-cta__inner">
        <Reveal stagger={0}>
          <div>
            <span className="k-eyebrow k-eyebrow--on-dark">{b.ctaEyebrow}</span>
            <h2 className="k-cta__title">{b.ctaTitel}</h2>
            <p className="k-cta__text">{b.ctaText}</p>
          </div>
        </Reveal>
        <Reveal stagger={1}>
          <div className="k-cta__contact">
            <div>
              <div className="k-small" style={{ color: "var(--night-300)" }}>
                Direkt anrufen
              </div>
              <a className="k-cta__phone" href={telLink(data.telefon)}>
                {data.telefon}
              </a>
            </div>
            <a className="k-btn k-btn--light" href="#kontakt">
              Erstgespräch anfragen <BtnArrow />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
