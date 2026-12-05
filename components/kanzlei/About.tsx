import Image from "next/image";
import { BtnArrow } from "@/components/kanzlei/BtnArrow";
import { Reveal } from "@/components/kanzlei/Reveal";
import type { Vorschau } from "@/lib/lead";

type AboutProps = {
  data: Vorschau;
};

export function About({ data }: AboutProps) {
  const b = data.beratung;
  if (!b) return null;

  const bild = b.aboutBild;

  return (
    <section className="k-section" id="kanzlei">
      <div className="k-container k-about">
        <Reveal stagger={0}>
          <div className="k-about__media" aria-hidden="true">
            {bild ? (
              <Image
                src={bild}
                alt=""
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
                className="object-cover"
              />
            ) : null}
          </div>
        </Reveal>
        <Reveal stagger={1}>
          <div className="k-about__body">
            <div>
              <span className="k-eyebrow">{b.aboutEyebrow}</span>
              <h2 className="k-h2" style={{ marginTop: 8 }}>
                {b.aboutTitel}
              </h2>
            </div>
            <p className="k-lead">{b.aboutLead}</p>
            <p style={{ margin: 0 }}>{b.aboutText}</p>
            <div>
              <a className="k-btn k-btn--secondary" href="#team">
                Team kennenlernen <BtnArrow />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}