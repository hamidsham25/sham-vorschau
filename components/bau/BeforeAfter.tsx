"use client";

import Image from "next/image";
import { useState } from "react";
import { IconSlider } from "@/components/bau/icons";
import { MediaPlaceholder } from "@/components/bau/MediaPlaceholder";
import { Reveal } from "@/components/bau/Reveal";
import type { BauVorherNachher } from "@/content/bau/types";

type BeforeAfterProps = {
  data: BauVorherNachher;
};

export function BeforeAfter({ data }: BeforeAfterProps) {
  const [pos, setPos] = useState(50);

  return (
    <section className="b-section" aria-labelledby="ba-title">
      <div className="b-container">
        <Reveal className="b-head">
          <div>
            <p className="b-label">{data.label}</p>
            <h2 className="b-h2" id="ba-title">
              {data.titel}
            </h2>
          </div>
          <div className="b-head__aside">
            <p className="b-small">{data.aside}</p>
          </div>
        </Reveal>
        <div className="b-ba" style={{ ["--pos" as string]: `${pos}%` }}>
          <div className="b-ba__img">
            {data.nachherBild ? (
              <Image
                src={data.nachherBild}
                alt=""
                fill
                sizes="(max-width: 960px) 100vw, 1280px"
                className="object-cover"
              />
            ) : (
              <MediaPlaceholder label={data.nachherLabel} variant="after" />
            )}
          </div>
          <div className="b-ba__img b-ba__before">
            {data.vorherBild ? (
              <Image
                src={data.vorherBild}
                alt=""
                fill
                sizes="(max-width: 960px) 100vw, 1280px"
                className="object-cover"
              />
            ) : (
              <MediaPlaceholder label={data.vorherLabel} variant="before" />
            )}
          </div>
          <div className="b-ba__line" aria-hidden="true" />
          <div
            className="b-ba__handle"
            aria-hidden="true"
            style={{ left: `var(--pos)` }}
          >
            <IconSlider />
          </div>
          <span className="b-ba__tag b-ba__tag--before" aria-hidden="true">
            {data.vorherLabel}
          </span>
          <span className="b-ba__tag b-ba__tag--after" aria-hidden="true">
            {data.nachherLabel}
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            aria-label="Vorher-Nachher-Vergleich verschieben"
            onChange={(event) => setPos(Number(event.target.value))}
          />
        </div>
      </div>
    </section>
  );
}
