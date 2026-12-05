import Image from "next/image";
import { IconCheck } from "@/components/bau/icons";
import { MediaPlaceholder } from "@/components/bau/MediaPlaceholder";
import { Reveal } from "@/components/bau/Reveal";
import type { BauUeber } from "@/content/bau/types";

type AboutProps = {
  ueber: BauUeber;
};

export function About({ ueber }: AboutProps) {
  return (
    <section
      className="b-section b-section--muted"
      id="ueber"
      aria-labelledby="ueber-title"
    >
      <div className="b-container">
        <div className="b-about">
          <Reveal className="b-about__media">
            {ueber.bild ? (
              <Image
                src={ueber.bild}
                alt=""
                width={640}
                height={800}
                className="h-full w-full object-cover"
              />
            ) : (
              <MediaPlaceholder label={ueber.bildLabel} />
            )}
          </Reveal>
          <Reveal className="b-about__text" stagger={1}>
            <p className="b-label">{ueber.label}</p>
            <h2 className="b-h2" id="ueber-title">
              {ueber.titel}
            </h2>
            <p className="b-lead">{ueber.lead}</p>
            <ul className="b-facts">
              {ueber.fakten.map((fakt) => (
                <li key={fakt}>
                  <IconCheck /> {fakt}
                </li>
              ))}
            </ul>
            <blockquote className="b-quote">
              „{ueber.zitat}“
              <footer>{ueber.zitatAutor}</footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
